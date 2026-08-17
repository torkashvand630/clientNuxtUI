import type { PodMeta, PodStoreApi, PodType } from '@/room/types/pod.ts';

import { useWhiteboardPodStore } from './pods/whiteboard.store.ts';
import { useVideoPodStore } from './pods/video.store.ts';
import { useFilesPodStore } from './pods/files.store.ts';
import { useLinksPodStore } from './pods/links.store.ts';
import { useNotesPodStore } from './pods/notes.store.ts';
import { usePollPodStore } from './pods/poll.store.ts';
import { useQaPodStore } from './pods/qa.store.ts';
import { useChatPodStore } from './pods/chat.store.ts';
import { useAttendeesPodStore } from './pods/attendees.store.ts';
import type {PodInstance} from "@/room/types/pod.ts";
import User from '@primeicons/vue/user';
import CloudUpload from '@primeicons/vue/cloud-upload';
import Users from '@primeicons/vue/users';
import CodeBranch from '@primeicons/vue/code-branch';
import Video from '@primeicons/vue/video';
import FileWord from '@primeicons/vue/file-word';
import Comments from '@primeicons/vue/comments';
import PenToSquare from '@primeicons/vue/pen-to-square';
import Question from '@primeicons/vue/question';
import ShareAlt from '@primeicons/vue/share-alt';
import PlayCircle from '@primeicons/vue/play-circle';
import NoteSticky from '@primeicons/vue/note-sticky';
import ChartBar from '@primeicons/vue/chart-bar';
import Link from '@primeicons/vue/link';
const asApi = (store: unknown): PodStoreApi => store as PodStoreApi;


/** Every available pod type, linked to its own dedicated store file. */
export const podRegistry: Record<PodType, PodMeta> = {
  whiteboard: {
    type: 'whiteboard',
    label: 'Whiteboard',
    icon: PenToSquare,
    accent: 'text-amber-400',
    ring: 'ring-amber-400/30',
    preferredZone: 'stage',
    useStore: () => asApi(useWhiteboardPodStore())
  },
  video: {
    type: 'video',
    label: 'Video',
    icon: Video,
    accent: 'text-rose-400',
    ring: 'ring-rose-400/30',
    preferredZone: 'stage',
    useStore: () => asApi(useVideoPodStore())
  },
  files: {
    type: 'files',
    label: 'Files',
    icon: CloudUpload,
    accent: 'text-emerald-400',
    ring: 'ring-emerald-400/30',
    preferredZone: 'side',
    useStore: () => asApi(useFilesPodStore())
  },
  links: {
    type: 'links',
    label: 'Web Links',
    icon: Link,
    accent: 'text-cyan-400',
    ring: 'ring-cyan-400/30',
    preferredZone: 'side',
    useStore: () => asApi(useLinksPodStore())
  },
  notes: {
    type: 'notes',
    label: 'Notes',
    icon: NoteSticky,
    accent: 'text-yellow-400',
    ring: 'ring-yellow-400/30',
    preferredZone: 'side',
    useStore: () => asApi(useNotesPodStore())
  },
  poll: {
    type: 'poll',
    label: 'Poll',
    icon: ChartBar,
    accent: 'text-violet-400',
    ring: 'ring-violet-400/30',
    preferredZone: 'side',
    useStore: () => asApi(usePollPodStore())
  },
  qa: {
    type: 'qa',
    label: 'Q & A',
    icon: Question,
    accent: 'text-orange-400',
    ring: 'ring-orange-400/30',
    preferredZone: 'stage',
    useStore: () => asApi(useQaPodStore())
  },
  chat: {
    type: 'chat',
    label: 'Chat',
    icon: Comments,
    accent: 'text-sky-400',
    ring: 'ring-sky-400/30',
    preferredZone: 'side',
    useStore: () => asApi(useChatPodStore())
  },
  attendees: {
    type: 'attendees',
    label: 'Attendees',
    icon: Users,
    accent: 'text-primary-400',
    ring: 'ring-primary-400/30',
    preferredZone: 'side',
    useStore: () => asApi(useAttendeesPodStore())
  },
  empty: {
    type: 'empty',
    label: 'empty',
    icon: 'i-lucide-messages-square',
    accent: 'text-sky-400',
    ring: 'ring-sky-400/30',
    preferredZone: 'side',
    useStore: () => asApi(useChatPodStore())
  },
  officeLibre: {
    type: 'officeLibre',
    label: 'officeLibre',
    icon: FileWord,
    accent: 'text-sky-400',
    ring: 'ring-sky-400/30',
    preferredZone: 'side',
    useStore: () => asApi(useChatPodStore())
  },
  diagram: {
    type: 'diagram',
    label: 'diagram',
    icon: ShareAlt,
    accent: 'text-sky-400',
    ring: 'ring-sky-400/30',
    preferredZone: 'side',
    useStore: () => asApi(useChatPodStore())
  },
  officeOnly: {
    type: 'officeOnly',
    label: 'officeOnly',
    icon: FileWord,
    accent: 'text-sky-400',
    ring: 'ring-sky-400/30',
    preferredZone: 'side',
    useStore: () => asApi(useChatPodStore())
  },
  screen: {
    type: 'screen',
    label: 'screen',
    icon: 'i-lucide-messages-square',
    accent: 'text-sky-400',
    ring: 'ring-sky-400/30',
    preferredZone: 'side',
    useStore: () => asApi(useChatPodStore())
  },
  player: {
    type: 'player',
    label: 'player',
    icon: PlayCircle,
    accent: 'text-sky-400',
    ring: 'ring-sky-400/30',
    preferredZone: 'side',
    useStore: () => asApi(useChatPodStore())
  },

};
export const AllPodRegistry = new Map<string, PodInstance>();
Object.values(podRegistry).forEach((p: PodMeta) => {

  const h ={
    id: p.type,
    title: p.label,
    size:30,
    type: p.type,
    icon: p.icon,

  } as PodInstance
  AllPodRegistry.set(h.id , h)

})
export const podTypes = Object.keys(podRegistry) as PodType[];

export function getPod(podType: PodType) : PodInstance {
  let  p = AllPodRegistry.get(podType)
  if(!p){
     p ={
      id: 'empty',
      title: 'empty',
      size:30,
      type: 'empty',
      icon: '',

    } as PodInstance
  }
  return p


}

export const getPodMeta = (type: PodType): PodMeta => podRegistry[type];
