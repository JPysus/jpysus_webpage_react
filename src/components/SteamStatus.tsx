import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import './SteamStatus.css';

const STEAM_PROFILE_URL = 'https://steamcommunity.com/id/JPysus/';
const STEAM_PROFILE_ENDPOINT = 'https://transpose.vercel.app/_steam';
const STEAM_SHARED_STYLESHEET =
  'https://community.cloudflare.steamstatic.com/public/shared/css/shared_global.css';
const STEAM_MARKUP_TAGS = new Set(['DIV', 'SPAN', 'IMG', 'VIDEO', 'SOURCE']);
const STEAM_MARKUP_ATTRIBUTES: Record<string, Set<string>> = {
  DIV: new Set(['class']),
  SPAN: new Set(['class']),
  IMG: new Set(['class', 'src', 'alt']),
  VIDEO: new Set(['class', 'autoplay', 'muted', 'loop', 'playsinline']),
  SOURCE: new Set(['src', 'type']),
};

interface SteamProfile {
  name: string;
  status: 'offline' | 'online' | 'gaming';
  statusLabel: string;
  isAway: boolean;
  avatarUrl: string | null;
  markup: string;
}

const isSteamAssetUrl = (value: string | null): value is string => {
  if (!value) return false;

  try {
    const url = new URL(value, STEAM_PROFILE_ENDPOINT);
    return (
      url.protocol === 'https:' &&
      (url.hostname === 'steamcommunity.com' ||
        url.hostname.endsWith('.steamstatic.com'))
    );
  } catch {
    return false;
  }
};

const getSteamAssetUrl = (element: Element | null): string | null => {
  const source = element?.getAttribute('src') ?? null;
  return isSteamAssetUrl(source) ? new URL(source, STEAM_PROFILE_ENDPOINT).href : null;
};

const sanitizeSteamMarkup = (container: Element): string => {
  for (const element of [
    container,
    ...Array.from(container.querySelectorAll('*')),
  ]) {
    if (!STEAM_MARKUP_TAGS.has(element.tagName)) {
      element.remove();
      continue;
    }

    for (const attribute of Array.from(element.attributes)) {
      const allowedAttributes = STEAM_MARKUP_ATTRIBUTES[element.tagName];
      if (!allowedAttributes.has(attribute.name)) {
        element.removeAttribute(attribute.name);
      } else if (
        attribute.name === 'src' &&
        !getSteamAssetUrl(element)
      ) {
        element.removeAttribute(attribute.name);
      } else if (attribute.name === 'src') {
        element.setAttribute(
          'src',
          new URL(attribute.value, STEAM_PROFILE_ENDPOINT).href,
        );
      } else if (
        attribute.name === 'type' &&
        !/^video\/(?:mp4|webm|ogg)$/i.test(attribute.value)
      ) {
        element.removeAttribute(attribute.name);
      } else if (
        attribute.name === 'class' &&
        !/^[\w -]*$/.test(attribute.value)
      ) {
        element.removeAttribute(attribute.name);
      }
    }
  }

  return container.outerHTML;
};

const getSteamProfile = (html: string): SteamProfile => {
  const document = new DOMParser().parseFromString(html, 'text/html');
  const container = document.querySelector('.miniprofile_container');
  const playerSection = container?.querySelector('.miniprofile_playersection');
  const persona = playerSection?.querySelector('.persona');

  if (
    !container ||
    container.tagName !== 'DIV' ||
    !playerSection ||
    !persona
  ) {
    throw new Error('Steam profile response did not contain a valid miniprofile.');
  }

  const name = persona.textContent?.trim();
  if (!name) {
    throw new Error('Steam profile response did not contain a profile name.');
  }

  const statusText =
    playerSection.querySelector('[class*="friend_status"]')?.textContent?.trim() ??
    container.querySelector('.miniprofile_gamesection .game_state')?.textContent?.trim() ??
    '';
  const classes = `${persona.className} ${playerSection.className} ${statusText}`
    .toLowerCase()
    .replace(/[\s_-]+/g, '');
  const status: SteamProfile['status'] = /ingame|gaming|playing/.test(classes)
    ? 'gaming'
    : classes.includes('offline')
      ? 'offline'
      : 'online';
  const statusLabel =
    statusText || (status === 'gaming' ? 'In-Game' : status === 'offline' ? 'Offline' : 'Online');

  return {
    name,
    status,
    statusLabel,
    isAway: /away|snooze|idle/.test(classes),
    avatarUrl: getSteamAssetUrl(
      playerSection.querySelector('.playersection_avatar img'),
    ),
    markup: sanitizeSteamMarkup(container),
  };
};

interface SteamStatusProps {
  isVisible: boolean;
}

export const SteamStatus: React.FC<SteamStatusProps> = ({ isVisible }) => {
  const [profile, setProfile] = useState<SteamProfile | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const profileMarkupRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadProfile = async () => {
      try {
        const response = await fetch(STEAM_PROFILE_ENDPOINT, {
          signal: controller.signal,
          headers: { Accept: 'text/html' },
        });
        if (!response.ok) {
          throw new Error(`Steam profile request failed (${response.status}).`);
        }

        const steamProfile = getSteamProfile(await response.text());
        if (!controller.signal.aborted) {
          setProfile(steamProfile);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error('Unable to load Steam profile details.', error);
        }
      }
    };

    void loadProfile();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const host = profileMarkupRef.current;
    if (!profile || !host) return;

    const shadowRoot = host.shadowRoot ?? host.attachShadow({ mode: 'open' });
    const stylesheet = document.createElement('link');
    stylesheet.rel = 'stylesheet';
    stylesheet.href = STEAM_SHARED_STYLESHEET;
    stylesheet.addEventListener('error', () => {
      console.error('Unable to load Steam mini-profile styles.');
    });

    const profileOverrides = document.createElement('style');
    profileOverrides.textContent = '.miniprofile_container { border-radius: 10px; }';

    const markup = document.createElement('template');
    markup.innerHTML = profile.markup;
    shadowRoot.replaceChildren(
      stylesheet,
      profileOverrides,
      markup.content.cloneNode(true),
    );
  }, [profile]);

  if (!profile) return null;

  const closeWhenFocusLeaves = (event: React.FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsOpen(false);
    }
  };

  return (
    <div
      ref={rootRef}
      hidden={!isVisible}
      className={`steam-status steam-status--${profile.status}${profile.isAway ? ' is-away' : ''}${isOpen ? ' is-open' : ''}`}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
      onFocus={() => setIsOpen(true)}
      onBlur={closeWhenFocusLeaves}
    >
      <a
        href={STEAM_PROFILE_URL}
        target="_blank"
        rel="noreferrer"
        className="steam-status__button"
        aria-label={`Steam profile: ${profile.name}, ${profile.statusLabel}`}
      >
        {profile.avatarUrl && <img src={profile.avatarUrl} alt="" />}
        <span>{profile.name}</span>
        <ChevronDown aria-hidden="true" />
      </a>

      <section
        id="steam-profile-card"
        className="steam-profile-card"
        aria-label={`${profile.name} Steam profile`}
      >
        <div ref={profileMarkupRef} className="steam-profile-card__content" />
      </section>
    </div>
  );
};
