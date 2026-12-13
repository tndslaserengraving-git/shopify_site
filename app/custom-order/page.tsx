import OrderWizard from '@/components/custom-order/OrderWizard';

export const metadata = {
  title: 'Custom Order',
  description: 'Request a custom laser engraving quote from TNDS Laser Engraving in St. Augustine, FL. Gifts, your own items, and bulk business orders. Quote within 24 hours.',
};

interface Props {
  searchParams: { product?: string };
}

export default function CustomOrderPage({ searchParams }: Props) {
  return (
    <div className="min-h-screen bg-brand-bg">
      <div className="bg-navy py-10 px-4 text-center">
        <h1 className="font-heading font-bold text-white text-3xl sm:text-4xl">
          Start a Custom Order
        </h1>
        <p className="font-body text-white/70 mt-2 text-sm">
          Tell us what you need and we'll bring it to life.
        </p>
      </div>
      <OrderWizard initialProductType={searchParams.product} />
    </div>
  );
}
