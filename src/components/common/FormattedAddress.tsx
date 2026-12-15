interface FormattedAddressProps {
  lines: readonly string[];
  className?: string;
}

export function FormattedAddress({ lines, className = 'contact-list__value' }: FormattedAddressProps) {
  return (
    <address className={className}>
      {lines.map((line) => (
        <span key={line} className="address-line">
          {line}
        </span>
      ))}
    </address>
  );
}