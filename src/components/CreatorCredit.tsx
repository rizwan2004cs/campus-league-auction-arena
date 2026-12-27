import { cn } from '@/lib/utils';

// Credits the maker and links to the portfolio. Plain anchor on purpose: it leaves the app, and
// crawlers follow it as a normal link back to mohammad-rizwan.com.
const CreatorCredit = ({ className }: { className?: string }) => (
  <p className={cn('text-sm', className)}>
    Built by{' '}
    <a
      href="https://mohammad-rizwan.com"
      rel="author noopener"
      className="font-semibold underline decoration-1 underline-offset-4 hover:opacity-80"
    >
      Syed Mohammad Rizwan
    </a>
  </p>
);

export default CreatorCredit;
