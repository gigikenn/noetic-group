"use client";

type PlusMenuProps = {
  href?: string;
};

function EnvelopeIcon() {
  return (
    <svg
      className="plusMenu__icon"
      width="27"
      height="27"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4.5 7.5h15v9h-15v-9Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M5.6 8.2 12 12.6l6.4-4.4"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PlusMenu({ href = "mailto:admin@noetic-group.com" }: PlusMenuProps) {
  return (
    <a className="plusMenu__button" href={href} data-cursor="interactive">
      <EnvelopeIcon />
      <span className="srOnly">Email</span>
    </a>
  );
}

