import chroma from 'chroma-js'
import Link from 'next/link'
import { Heading, Text } from './typography'

// How strongly the card's colour tints its background (doubled on hover).
const TINT = 0.05

export default function ContentBox({ title, description, link, color, textColor }) {
  return (
    <Link href={link} target="_blank">
      <div className="content-box">
        <Heading medium color={color}>
          {title}
        </Heading>
        <Text medium color={textColor}>
          {description}
        </Text>
        <style jsx>{`
        .content-box {
          width: 100%;
          padding: 10px 20px 15px 20px;
          border-radius: 12px;
          background-color: ${chroma(color).alpha(TINT)};
          box-shadow: 0 0 0 1px ${chroma(color).alpha(0)};
          transition:
            background-color 0.2s ease,
            box-shadow 0.2s ease,
            transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .content-box:hover {
          background-color: ${chroma(color).alpha(TINT * 2)};
          /* Keep the border a fixed step above the hover background so it reads the same on every card. */
          box-shadow: 0 0 0 1px ${chroma(color).alpha(TINT * 2 + 0.15)};
          transform: translateY(-3px);
        }
        .content-box:active {
          transform: translateY(-1px);
          transition-duration: 0.1s;
        }
        @media (prefers-reduced-motion: reduce) {
          .content-box,
          .content-box:hover,
          .content-box:active {
            transform: none;
          }
        }`}</style>
      </div>
    </Link>
  )
}
