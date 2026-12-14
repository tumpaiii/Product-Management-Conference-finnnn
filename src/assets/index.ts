import communityImg from './images/community.jpg';
import conferenceImg from './images/conference.jpg';
import sanFranciscoImg from './images/san-francisco.jpg';
import sessionImg from './images/session.jpg';

import program1181738 from './images/program/1181738.jpg';
import program26202153 from './images/program/26202153.jpg';
import program5668495 from './images/program/5668495.jpg';
import program6949934 from './images/program/6949934.jpg';

import speaker18032391 from './images/speakers/18032391.jpg';
import speaker29995581 from './images/speakers/29995581.jpg';
import speaker30004325 from './images/speakers/30004325.jpg';
import speaker33331334 from './images/speakers/33331334.jpg';
import speaker37148308 from './images/speakers/37148308.jpg';
import speaker7468194 from './images/speakers/7468194.jpg';

import atlassianIcon from './icons/atlassian.svg';
import figmaIcon from './icons/figma.svg';
import miroIcon from './icons/miro.svg';
import mixpanelIcon from './icons/mixpanel.svg';
import notionIcon from './icons/notion.svg';

export const IMAGES = {
  community: communityImg,
  conference: conferenceImg,
  sanFrancisco: sanFranciscoImg,
  session: sessionImg,
  program: {
    '1181738': program1181738,
    '26202153': program26202153,
    '5668495': program5668495,
    '6949934': program6949934,
  },
  speakers: {
    '18032391': speaker18032391,
    '29995581': speaker29995581,
    '30004325': speaker30004325,
    '33331334': speaker33331334,
    '37148308': speaker37148308,
    '7468194': speaker7468194,
  },
} as const;

export const PARTNER_ICONS = {
  figma: figmaIcon,
  miro: miroIcon,
  notion: notionIcon,
  atlassian: atlassianIcon,
  mixpanel: mixpanelIcon,
} as const;
