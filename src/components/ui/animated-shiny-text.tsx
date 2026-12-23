// Animated Shiny Text — a line of text filled with a gradient that sweeps
// across it forever. From 21st.dev (@anurag-mishra22), adapted to the
// project's motion import and class helper.

import { motion, type Variants } from 'motion/react'
import { useState, type HTMLAttributes } from 'react'

import { cx } from '../../lib/cx'

export interface AnimatedTextProps extends HTMLAttributes<HTMLDivElement> {
  text: string
  gradientColors?: string
  gradientAnimationDuration?: number
  hoverEffect?: boolean
  className?: string
  textClassName?: string
}

export function AnimatedText({
  text,
  gradientColors = 'linear-gradient(90deg, #000, #fff, #000)',
  gradientAnimationDuration = 1,
  hoverEffect = false,
  className,
  textClassName,
  ...props
}: AnimatedTextProps) {
  const [isHovered, setIsHovered] = useState(false)

  const textVariants: Variants = {
    initial: { backgroundPosition: '0 0' },
    animate: {
      backgroundPosition: '100% 0',
      transition: { duration: gradientAnimationDuration, repeat: Infinity, repeatType: 'reverse' },
    },
  }

  return (
    <div className={cx('flex items-center justify-center py-8', className)} {...props}>
      <motion.span
        className={cx('block', textClassName)}
        style={{
          background: gradientColors,
          backgroundSize: '200% auto',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          color: 'transparent',
          textShadow: isHovered ? '0 0 8px rgba(255,255,255,0.3)' : 'none',
        }}
        variants={textVariants}
        initial="initial"
        animate="animate"
        onHoverStart={() => hoverEffect && setIsHovered(true)}
        onHoverEnd={() => hoverEffect && setIsHovered(false)}
      >
        {text}
      </motion.span>
    </div>
  )
}
