import { Composition } from "remotion"

import { CursoDoppler, TOTAL } from "./Video"

export const RemotionRoot = () => (
  <Composition id="CursoDoppler" component={CursoDoppler} durationInFrames={TOTAL} fps={30} width={1080} height={1920} />
)
