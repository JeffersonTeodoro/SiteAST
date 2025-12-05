import React from 'react'
import horiz from '../../assets/logo-ast-horizontal.svg'
import icon from '../../assets/logo-ast-icon.svg'
import colorful from '../../assets/logo-ast-colorful.svg'
import mono from '../../assets/logo-ast-monochrome.svg'
import './logo.css'

export default function Logo({ variant = 'horizontal', className = '', alt = 'AST ELETRONICA' }) {
  let src = horiz
  if (variant === 'icon') src = icon
  if (variant === 'colorful') src = colorful
  if (variant === 'mono') src = mono

  const extra = `${className} logo-${variant}`.trim()

  return <img src={src} alt={alt} className={extra} />
}
