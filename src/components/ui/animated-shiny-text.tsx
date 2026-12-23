// Animated Shiny Text — a line of text filled with a gradient that sweeps
// across it forever. From 21st.dev (@anurag-mishra22), adapted to the
// project's motion import and class helper.

import { motion, type Variants } from 'motion/react'

import { cx } from '../../lib/cx'

export interface AnimatedTextProps {
  text: string
  gradientColors: string
  gradientAnimationDuration?: number
  className?: string
  textClassName?: string
}

export function AnimatedText({ text, gradientColors, gradientAnimationDuration = 1, className, textClassName }: AnimatedTextProps) {
  const variants: Variants = {
    initial: { backgroundPosition: '0 0' },
    animate: {
      backgroundPosition: '100% 0',
      transition: { duration: gradientAnimationDuration, repeat: Infinity, repeatType: 'reverse' },
    },
  }

  return (
    <div className={cx('flex items-center justify-center py-8', className)}>
      <motion.span
        className={cx('block', textClassName)}
        style={{
          background: gradientColors,
          backgroundSize: '200% auto',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          color: 'transparent',
        }}
        variants={variants}
        initial="initial"
        animate="animate"
      >
        {text}
      </motion.span>
    </div>
  )
}
