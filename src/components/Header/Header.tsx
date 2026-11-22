import { Badge } from 'antd'
import type { FC } from 'react'
import MarqueeModule from "react-fast-marquee";
import styles from './Header.module.scss'

const Marquee = (MarqueeModule as any).default;

export const Header: FC = () => {
  return (
    <>
      <div className={styles.logo}>
        <img src="src/assets/images/logo.svg" />
      </div>
      <div className={styles.container}>
        <div className={styles.titleContainer}>
          <Badge color="#0A0A0A" text="LIVE MARKETS" />
        </div>
        <div className={styles.lineContainer}>
          <Marquee pauseOnHover gradient={false}>
            <div style={{color: '#fff'}}>
              123 123 123 13 213
            </div>
          </Marquee>
        </div>
      </div>
    </>
  )
}
