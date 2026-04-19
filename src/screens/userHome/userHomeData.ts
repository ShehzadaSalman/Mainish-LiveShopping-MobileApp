import { VideoCard } from '../../components/userHome/VideoCardItem';

import ForYouIcon from '../../../assets/icons/user.svg';
import SneakerIcon from '../../../assets/icons/ph_sneaker-fill.svg';
import WatchIcon from '../../../assets/icons/watch_tab.svg';
import ShirtIcon from '../../../assets/icons/shirt.svg';
import PetsIcon from '../../../assets/icons/pets.svg';
import HeadphoneIcon from '../../../assets/icons/primary-headphone.svg';

export const CARD_THUMBNAIL = {
  uri: 'https://plus.unsplash.com/premium_photo-1684529266234-8a22e4df729b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
};

export const CATEGORY_PILLS = [
  { id: 'for-you',  label: 'For You',  Icon: ForYouIcon },
  { id: 'sneakers', label: 'Sneakers', Icon: SneakerIcon },
  { id: 'watches',  label: 'Watches',  Icon: WatchIcon },
  { id: 'jackets',  label: 'Jackets',  Icon: ShirtIcon },
  { id: 'pets',     label: 'Pets',     Icon: PetsIcon },
];

export const TOP_CATEGORIES = [
  { id: 'headphones', label: 'Headphones', Icon: HeadphoneIcon },
  { id: 'tshirts',    label: 'T-Shirts',   Icon: HeadphoneIcon },
  { id: 'activewear', label: 'Activewear', Icon: HeadphoneIcon },
];

export const RECOMMENDED_CARDS: VideoCard[] = [
  {
    id: '1',
    username: '@jake.peralta',
    title: '$1 Start Ladabu Doll\nClothes | Tons of free stuff',
    thumbnail: CARD_THUMBNAIL,
    viewCount: 347,
    category: 'Watches',
  },
  {
    id: '2',
    username: '@thesequel_project',
    title: '$1 Start Ladabu Doll\nClothes | Tons of free stuff',
    thumbnail: CARD_THUMBNAIL,
    viewCount: 212,
    category: 'Sneakers',
  },
  {
    id: '3',
    username: '@ItemExclusive',
    title: 'Watches for $50 flat | Buy 1 get 1 | Casino, Seiko...',
    thumbnail: CARD_THUMBNAIL,
    viewCount: 530,
    category: 'Watches',
  },
  {
    id: '4',
    username: '@kicks_sneaker',
    title: 'Sneakers starting at just $9 | Free Sneakers | Nike...',
    thumbnail: CARD_THUMBNAIL,
    viewCount: 189,
    category: 'Sneakers',
  },
];

export const FOLLOWING_CARDS: VideoCard[] = [
  {
    id: '1',
    username: '@jake.peralta',
    title: '$1 Start Ladabu Doll\nClothes | Tons of free stuff',
    thumbnail: CARD_THUMBNAIL,
    viewCount: 347,
    category: 'Watches',
  },
  {
    id: '2',
    username: '@jake.peralta',
    title: '$1 Start Ladabu Doll\nClothes | Tons of free stuff',
    thumbnail: CARD_THUMBNAIL,
    viewCount: 212,
    category: 'Watches',
  },
  {
    id: '3',
    username: '@jake.peralta',
    title: '$1 Start Ladabu Doll\nClothes | Tons of free stuff',
    thumbnail: CARD_THUMBNAIL,
    viewCount: 189,
    category: 'Watches',
  },
];

export const ALL_RECOMMENDED_CARDS: VideoCard[] = [
  ...RECOMMENDED_CARDS,
  {
    id: '5',
    username: '@david.watches',
    title: 'Watches for $20 flat | Buy 1 get 1 | Casio, Seiko, Citize...',
    thumbnail: CARD_THUMBNAIL,
    viewCount: 347,
    category: 'Watches',
  },
  {
    id: '6',
    username: '@david.watches',
    title: 'Watches for $20 flat | Buy 1 get 1 | Casio, Seiko, Citize...',
    thumbnail: CARD_THUMBNAIL,
    viewCount: 347,
    category: 'Watches',
  },
  {
    id: '7',
    username: '@kicks_sneaks',
    title: 'Free Kicks Only Yet Starts!',
    thumbnail: CARD_THUMBNAIL,
    viewCount: 347,
    category: 'Sneakers',
  },
  {
    id: '8',
    username: '@kicks_sneaks',
    title: 'Free Kicks Only Yet Starts!',
    thumbnail: CARD_THUMBNAIL,
    viewCount: 347,
    category: 'Sneakers',
  },
];
