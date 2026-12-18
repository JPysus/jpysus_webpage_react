import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import './SteamStatus.css';

const STEAM_PROFILE_URL = 'https://steamcommunity.com/id/JPysus/';
const STEAM_PROFILE_ENDPOINT = 'https://transpose.vercel.app/_steam';

interface SteamDetail {
  iconUrl: string | null;
  name: string;
  value: string;
  level: string | null;
}

interface SteamProfile {
  name: string;
  status: 'offline' | 'online' | 'gaming';
  statusLabel: string;
  isAway: boolean;
  avatarUrl: string | null;
  avatarFrameUrl: string | null;
  nameplateSources: string[];
  details: SteamDetail[];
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

const getSteamProfile = (html: string): SteamProfile => {
  const document = new DOMParser().parseFromString(html, 'text/html');
  const container = document.querySelector('.miniprofile_container');
  const playerSection = container?.querySelector('.miniprofile_playersection');
  const persona = playerSection?.querySelector('.persona');

  if (!container || !playerSection || !persona) {
    throw new Error('Steam profile response did not contain a valid miniprofile.');
  }

  const name = persona.textContent?.trim();
  if (!name) {
    throw new Error('Steam profile response did not contain a profile name.');
  }

  const statusText =
    playerSection.querySelector('[class*="friend_status"]')?.textContent?.trim() ??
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

  const nameplateSources = Array.from(
    container.querySelectorAll('.miniprofile_nameplate source'),
  )
    .map((source) => source.getAttribute('src'))
    .filter(isSteamAssetUrl);

  const details = Array.from(
    container.querySelectorAll('.miniprofile_featuredcontainer'),
  )
    .map((detail): SteamDetail => ({
      iconUrl: getSteamAssetUrl(detail.querySelector('.badge_icon, img')),
      name: detail.querySelector('.description .name')?.textContent?.trim() ?? '',
      value: detail.querySelector('.description .xp')?.textContent?.trim() ?? '',
      level:
        detail.querySelector('.friendPlayerLevelNum')?.textContent?.trim() ?? null,
    }))
    .filter((detail) => detail.name || detail.level);

  return {
    name,
    status,
    statusLabel,
    isAway: /away|snooze|idle/.test(classes),
    avatarUrl: getSteamAssetUrl(
      playerSection.querySelector('.playersection_avatar img'),
    ),
    avatarFrameUrl: getSteamAssetUrl(
      playerSection.querySelector('.playersection_avatar_frame img'),
    ),
    nameplateSources,
    details,
  };
};

interface SteamStatusProps {
  isVisible: boolean;
}

export const SteamStatus: React.FC<SteamStatusProps> = ({ isVisible }) => {
  const [profile, setProfile] = useState<SteamProfile | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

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
      <button
        type="button"
        className="steam-status__button"
        aria-label={`Steam profile: ${profile.name}, ${profile.statusLabel}`}
        aria-expanded={isOpen}
        aria-controls="steam-profile-card"
        onClick={() => setIsOpen((open) => !open)}
      >
        {profile.avatarUrl && <img src={profile.avatarUrl} alt="" />}
        <span>{profile.name}</span>
        <ChevronDown aria-hidden="true" />
      </button>

      <section
        id="steam-profile-card"
        className="steam-profile-card"
        aria-label={`${profile.name} Steam profile`}
      >
        <div className="steam-profile-card__header">
          {profile.nameplateSources.length > 0 && (
            <video autoPlay muted loop playsInline aria-hidden="true">
              {profile.nameplateSources.map((source) => (
                <source key={source} src={source} />
              ))}
            </video>
          )}
          <div className="steam-profile-card__player">
            <div className="steam-profile-card__avatar">
              {profile.avatarUrl && <img src={profile.avatarUrl} alt="" />}
              {profile.avatarFrameUrl && (
                <img
                  className="steam-profile-card__avatar-frame"
                  src={profile.avatarFrameUrl}
                  alt=""
                />
              )}
            </div>
            <div className="steam-profile-card__identity">
              <a href={STEAM_PROFILE_URL} target="_blank" rel="noreferrer">
                {profile.name}
              </a>
              <span>{profile.statusLabel}</span>
            </div>
          </div>
        </div>

        {profile.details.length > 0 && (
          <div className="steam-profile-card__details">
            {profile.details.map((detail, index) => (
              <div
                className="steam-profile-card__detail"
                key={`${detail.name}-${index}`}
              >
                {detail.level ? (
                  <span className="steam-profile-card__level">
                    {detail.level}
                  </span>
                ) : (
                  detail.iconUrl && <img src={detail.iconUrl} alt="" />
                )}
                <div>
                  <span>{detail.name}</span>
                  {detail.value && <small>{detail.value}</small>}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
