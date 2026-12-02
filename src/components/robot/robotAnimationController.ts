import * as THREE from "three";

export type PortfolioSectionId =
  | "hero"
  | "about"
  | "skills"
  | "experience"
  | "projects"
  | "education"
  | "contact";

export const SECTION_CLIP_MAP: Record<PortfolioSectionId, string> = {
  hero: "HeroIdle",
  about: "AboutWave",
  skills: "SkillsScan",
  projects: "ProjectsPoint",
  experience: "ExperienceWork",
  education: "EducationThink",
  contact: "ContactCelebrate",
};

export class RobotAnimationController {
  private mixer: THREE.AnimationMixer;
  private actions = new Map<string, THREE.AnimationAction>();
  private missingClips: string[] = [];
  private activeClipName: string | null = null;
  private activeAction: THREE.AnimationAction | null = null;
  private eyeLeft: THREE.Object3D | null = null;
  private eyeRight: THREE.Object3D | null = null;
  private eyePupilLeft: THREE.Object3D | null = null;
  private eyePupilRight: THREE.Object3D | null = null;

  constructor(root: THREE.Object3D, clips: THREE.AnimationClip[]) {
    this.mixer = new THREE.AnimationMixer(root);
    this.eyeLeft = root.getObjectByName("EyeLeft") ?? null;
    this.eyeRight = root.getObjectByName("EyeRight") ?? null;
    this.eyePupilLeft = root.getObjectByName("EyePupilLeft") ?? null;
    this.eyePupilRight = root.getObjectByName("EyePupilRight") ?? null;

    const clipByName = new Map<string, THREE.AnimationClip>();
    for (const clip of clips) {
      clipByName.set(clip.name, clip);
      const action = this.mixer.clipAction(clip);
      action.setLoop(THREE.LoopRepeat, Infinity);
      this.actions.set(clip.name, action);
    }

    // Explicitly verify every expected section clip exists without fabricating missing ones
    for (const [section, clipName] of Object.entries(SECTION_CLIP_MAP)) {
      if (!clipByName.has(clipName)) {
        this.missingClips.push(`${section}:${clipName}`);
      }
    }

    if (this.missingClips.length > 0) {
      console.warn(
        `[RobotAnimationController] Missing expected GLB animation clips: ${this.missingClips.join(", ")}`
      );
    }
  }

  public getMissingClips(): readonly string[] {
    return this.missingClips;
  }

  public getActiveClipName(): string | null {
    return this.activeClipName;
  }

  public transitionToSection(
    section: PortfolioSectionId,
    fadeDuration = 0.45
  ): void {
    const requestedClip = SECTION_CLIP_MAP[section];
    let targetAction = this.actions.get(requestedClip);
    let resolvedClipName = requestedClip;

    // If requested clip is missing from the GLB, explicitly fall back without pretending it exists
    if (!targetAction) {
      const fallbackName = SECTION_CLIP_MAP.hero;
      const fallbackAction =
        this.actions.get(fallbackName) ?? this.actions.values().next().value;
      if (!fallbackAction) return;
      targetAction = fallbackAction;
      resolvedClipName = fallbackAction.getClip().name;
    }

    // Never restart an already-active animation
    if (this.activeClipName === resolvedClipName && this.activeAction === targetAction) {
      return;
    }

    const previousAction = this.activeAction;
    this.activeClipName = resolvedClipName;
    this.activeAction = targetAction;

    targetAction.reset();
    targetAction.enabled = true;
    targetAction.setEffectiveTimeScale(1);
    targetAction.setEffectiveWeight(1);
    targetAction.play();

    if (previousAction && previousAction !== targetAction) {
      previousAction.crossFadeTo(targetAction, fadeDuration, true);
    } else {
      targetAction.fadeIn(fadeDuration);
    }
  }

  public update(delta: number, paused = false): void {
    if (paused) return;
    // Clamp delta to prevent large jumps when tab regains focus
    this.mixer.update(Math.min(delta, 0.05));
  }

  public updateEyeLook(normX: number, normY: number): void {
    // Move entire glowing eye assemblies inside the dark visor + extra inner pupil parallax
    const eyeOffsetX = THREE.MathUtils.clamp(normX * 0.082, -0.085, 0.085);
    const eyeOffsetY = THREE.MathUtils.clamp(normY * 0.052, -0.055, 0.055);

    if (this.eyeLeft) {
      this.eyeLeft.position.x = THREE.MathUtils.lerp(
        this.eyeLeft.position.x,
        -0.18 + eyeOffsetX,
        0.18
      );
      this.eyeLeft.position.y = THREE.MathUtils.lerp(
        this.eyeLeft.position.y,
        0.01 + eyeOffsetY,
        0.18
      );
    }

    if (this.eyeRight) {
      this.eyeRight.position.x = THREE.MathUtils.lerp(
        this.eyeRight.position.x,
        0.18 + eyeOffsetX,
        0.18
      );
      this.eyeRight.position.y = THREE.MathUtils.lerp(
        this.eyeRight.position.y,
        0.01 + eyeOffsetY,
        0.18
      );
    }

    const pupilX = THREE.MathUtils.clamp(normX * 0.024, -0.026, 0.026);
    const pupilY = THREE.MathUtils.clamp(normY * 0.018, -0.02, 0.02);

    if (this.eyePupilLeft) {
      this.eyePupilLeft.position.x = THREE.MathUtils.lerp(
        this.eyePupilLeft.position.x,
        pupilX,
        0.22
      );
      this.eyePupilLeft.position.y = THREE.MathUtils.lerp(
        this.eyePupilLeft.position.y,
        pupilY,
        0.22
      );
    }

    if (this.eyePupilRight) {
      this.eyePupilRight.position.x = THREE.MathUtils.lerp(
        this.eyePupilRight.position.x,
        pupilX,
        0.22
      );
      this.eyePupilRight.position.y = THREE.MathUtils.lerp(
        this.eyePupilRight.position.y,
        pupilY,
        0.22
      );
    }
  }

  public dispose(): void {
    this.mixer.stopAllAction();
    this.actions.clear();
    this.activeAction = null;
    this.activeClipName = null;
  }
}
