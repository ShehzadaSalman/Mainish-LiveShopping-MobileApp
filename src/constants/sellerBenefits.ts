import type { ComponentType } from 'react';
import type { SvgProps } from 'react-native-svg';

import CoinIcon from '../../assets/icons/coin.svg';
import GlobalIcon from '../../assets/icons/global.svg';
import SearchIcon from '../../assets/icons/search.svg';
import StatUpIcon from '../../assets/icons/stat-up.svg';
import TvIcon from '../../assets/icons/tv.svg';
import UserAddIcon from '../../assets/icons/user-add.svg';
import ProfileTwoUserIcon from '../../assets/icons/profile-2user.svg';
import CartIcon from '../../assets/icons/cart.svg';

type SellerBenefit = {
  Icon: ComponentType<SvgProps>;
  title: string;
  description: string;
};

export const sellerBenefits: readonly SellerBenefit[] = [
  {
    Icon: StatUpIcon,
    title: 'Low fees. Higher Margins.',
    description:
      'Sell with commissions as low as 3-7% and maximize your profit on every sale.',
  },
  {
    Icon: GlobalIcon,
    title: 'Sell Anywhere, Anytime',
    description:
      'Sell in your area or ship across the U.S. with flexible fulfillment options.',
  },
  {
    Icon: CoinIcon,
    title: 'Flexible Fulfillment Paid By Buyers',
    description:
      'Ship nationwide, offer in-store pickup, or enable fast local delivery.',
  },
  {
    Icon: TvIcon,
    title: 'Bring Products, Services, Food, and More',
    description:
      'Go live with live shows and shoppable videos that drive real-time sales.',
  },
  {
    Icon: ProfileTwoUserIcon,
    title: 'Grow Your Audience and Build Repeat Buyers',
    description:
      'MAINish shares opted-in customer data with sellers to strengthen retention.',
  },
  {
    Icon: SearchIcon,
    title: 'Hosts Discover Your Products and Sell For You',
    description:
      'Hosts can introduce your products to their audiences through collaborative live shows.',
  },
  {
    Icon: UserAddIcon,
    title: 'You Can Also Discover and Invite Hosts',
    description:
      'Find local or nationwide hosts to promote your products or services wherever they are.',
  },
  {
    Icon: CartIcon,
    title: 'Sell To Your Audiences',
    description:
      'Sell on MAINish and extend your storefront to your own website and mobile app.',
  },
] as const;
