// Hero theme — SDK event listeners for UI feedback

export default function initHeroEvents() {
  if (typeof salla === 'undefined') return;

  salla.cart?.event?.onItemAdded?.(() => {
    document.dispatchEvent(new CustomEvent('hero:cart:added'));
  });

  salla.cart?.event?.onCouponAdded?.(() => {
    document.dispatchEvent(new CustomEvent('hero:coupon:added'));
  });

  salla.auth?.event?.onLogin?.(() => {
    document.dispatchEvent(new CustomEvent('hero:auth:login'));
  });
}
