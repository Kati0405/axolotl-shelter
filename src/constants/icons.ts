import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import HourglassBottomIcon from '@mui/icons-material/HourglassBottom';
import EmojiEmotionsIcon from '@mui/icons-material/EmojiEmotions';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import PaletteIcon from '@mui/icons-material/Palette';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty';
import BlockIcon from '@mui/icons-material/Block';

export const ATTRIBUTE_ICONS = {
    regenSkill: AutoAwesomeIcon,
    age: HourglassBottomIcon,
    mood: EmojiEmotionsIcon,
    favoriteSnack: RestaurantIcon,
    color: PaletteIcon,
  } as const;
  
  export const STATUS_ICONS = {
    available: CheckCircleIcon,
    reserved: HourglassEmptyIcon,
    adopted: BlockIcon,
  } as const;