"use client";

import { Profile, profileFields } from "../lib/extract";

export default function ProfileForm({
  profile,
  locked,
  onChange,
}: {
  profile: Profile;
  locked: boolean;
  onChange: (profile: Profile) => void;
}) {
  return (
    <>
      {profileFields.map(({ key, label }) => (
        <div key={key}>
          <label htmlFor={`field-${key}`}>{label}</label>
          <input
            id={`field-${key}`}
            type="text"
            value={profile[key]}
            disabled={locked}
            onChange={(e) => onChange({ ...profile, [key]: e.target.value })}
          />
        </div>
      ))}
    </>
  );
}
