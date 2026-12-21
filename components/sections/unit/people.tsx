import Image from "next/image";
import { COMMITTEE_PHOTO, MEMBER_SOCIALS, type Member } from "../landing/data";

function initials(name: string) {
  const parts = name.replace(/^(Prof|Dr|Ms|Mr|Mrs)\.\s+/i, "").split(/\s+/);
  return [parts[0], ...(parts.length > 1 ? parts.slice(-1) : [])]
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export type MemberGroup = {
  readonly label?: string;
  readonly narrow?: boolean;
  readonly rows: readonly (readonly Member[])[];
};

function MemberProfile({ member }: { member: Member }) {
  const photo = member.imageUrl;
  return (
    <li data-member="">
      {photo && photo !== COMMITTEE_PHOTO ? (
        <div className="portrait">
          <Image
            src={photo}
            alt={member.name}
            width={384}
            height={480}
            sizes="(max-width: 599px) 70vw, (max-width: 1099px) 45vw, 350px"
          />
        </div>
      ) : (
        <span className="member-initials" aria-hidden>
          {initials(member.name)}
        </span>
      )}
      <div className="member-info">
        <p className="member-name">{member.name}</p>
        <p className="member-role">{member.role}</p>
        <div className="member-contacts">
          {MEMBER_SOCIALS.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.name}
                href={social.href(member)}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label(member)}
                title={social.label(member)}
              >
                <Icon size={18} aria-hidden />
              </a>
            );
          })}
        </div>
      </div>
    </li>
  );
}

export function UnitPeople({ groups }: { groups: readonly MemberGroup[] }) {
  return (
    <div className="people">
      {groups.map((group) => {
        const members = group.rows.flat();
        if (!members.length) return null;
        return (
          <div
            key={group.label ?? "members"}
            className="member-group"
            data-count={members.length}
          >
            {group.label && <h3>{group.label}</h3>}
            <ul className="profiles">
              {members.map((member, index) => (
                <MemberProfile key={member.email + index} member={member} />
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
