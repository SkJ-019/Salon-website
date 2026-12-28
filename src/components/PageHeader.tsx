import type { CSSProperties, ReactNode } from 'react'
import Nav from './Nav'
import './PageHeader.css'

type Props = {
  title: string
  /** where the title block sits; positions come from each page's Figma frame */
  titleStyle: CSSProperties
  /** optional intro paragraph under the title */
  text?: string
  textStyle?: CSSProperties
  /** decorative picture(s) on the right */
  children?: ReactNode
}

export default function PageHeader({ title, titleStyle, text, textStyle, children }: Props) {
  return (
    <header className="page-header">
      <div className="stage">
        <Nav variant="page" />
        <h1 className="page-header__title" style={titleStyle}>
          {title}
        </h1>
        {text && (
          <p className="page-header__text" style={textStyle}>
            {text}
          </p>
        )}
        {children}
      </div>
    </header>
  )
}
