// The words and addresses the shared pages (bag, checkout, account) need from this shop.
import config from '../../../shop.config.js';

export default {
  id: config.id, name: config.name, prefix: config.orderPrefix,
  shop: '/watches', shopLabel: 'See the watches', path: slug => '/watches/' + slug,
  kind: (colour, size) => `${colour} dial, ${size.toLowerCase()} strap`,
  bag: 'Your bag', bagEmpty: 'Nothing in here yet', bagEmptyMore: 'Take your time. Watches you add wait here, even after you close the page.',
  thanks: 'Thank you. We are winding it now.',
  signTitle: 'You again, good', signMore: 'See where your orders are, and find the watches you saved.',
  joinTitle: 'Make an account', joinMore: 'Your address is filled in at the checkout, and your orders and saved watches stay in one place.',
  trackTitle: 'When does it arrive?',
};
