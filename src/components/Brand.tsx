import Link from 'next/link';

export default function Brand() {
    return (
        <Link className="brand" href="/" aria-label="Курпаты, на главную">
            <svg viewBox="0 0 52 52" fill="none" aria-hidden="true">
                <circle cx="26" cy="26" r="17" stroke="currentColor" strokeWidth="3.2" />
                <circle cx="26" cy="9" r="4.4" fill="currentColor" />
                <circle cx="11.28" cy="34.5" r="4.4" fill="currentColor" />
                <circle cx="40.72" cy="34.5" r="4.4" fill="currentColor" />
                <circle cx="26" cy="26" r="4.5" stroke="#8ac3cf" strokeWidth="2.1" />
            </svg>
            <span>Курпаты</span>
        </Link>
    );
}
