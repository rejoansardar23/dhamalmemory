import { cn } from "@lib/utils"

/**
 * Utility function that combines DM Sans with required typography styles
 * (letter-spacing: -0.01em and line-height: 135%)
 */
export function dmSansClassName(additionalClasses?: string) {
	return cn(
		"font-dm-sans",
		"tracking-[-0.01em]",
		"leading-[135%]",
		additionalClasses,
	)
}

/**
 * Utility function that combines DM Sans with required typography styles
 * (letter-spacing: -0.01em and line-height: 125%)
 */
export function dmSans125ClassName(additionalClasses?: string) {
	return cn(
		"font-dm-sans",
		"tracking-[-0.01em]",
		"leading-[125%]",
		additionalClasses,
	)
}

/**
 * Utility function that combines DM Mono with required typography styles
 * (letter-spacing: -0.01em and line-height: 135%)
 */
export function dmMonoClassName(additionalClasses?: string) {
	return cn(
		"font-dm-mono",
		"tracking-[-0.01em]",
		"leading-[135%]",
		additionalClasses,
	)
}
