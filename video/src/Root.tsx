import { Composition } from "remotion"

import { STORIES, STORY_FRAMES } from "./Stories"
import { CursoDoppler, TOTAL } from "./Video"

export const RemotionRoot = () => (
  <>
    <Composition id="CursoDoppler" component={CursoDoppler} durationInFrames={TOTAL} fps={30} width={1080} height={1920} />
    {STORIES.map(([id, Comp]) => (
      <Composition key={id} id={id} component={Comp} durationInFrames={STORY_FRAMES} fps={30} width={1080} height={1920} />
    ))}
  </>
)
