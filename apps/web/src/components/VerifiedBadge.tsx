type VerificationStatus = 'PENDING' | 'IN_REVIEW' | 'APPROVED' | 'REJECTED' | 'VERIFIED';

type VerificationShape =
  | { verification?: { status?: VerificationStatus | string | null } | null }
  | null
  | undefined;

export function isProfileVerified(profile: VerificationShape): boolean {
  const status = profile?.verification?.status;
  return status === 'APPROVED' || status === 'VERIFIED';
}

export function VerifiedBadge() {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '4px',
        marginLeft: '6px',
        padding: '2px 8px',
        background: '#FFF7DC',
        border: '1px solid #E8C96A',
        borderRadius: '999px',
        color: '#6B4E00',
        fontSize: '11px',
        fontWeight: 700,
        lineHeight: 1.2,
        verticalAlign: 'middle',
        whiteSpace: 'nowrap',
      }}
    >
      <svg
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
      </svg>
      சரிபார்க்கப்பட்டது
    </span>
  );
}
