import './KingsClipPhoneThumbnail.css'

export interface KingsClipPhoneThumbnailProps {
  videoSrc?: string
  posterSrc?: string
  isGif?: boolean
  title?: string
  ratio?: string
  platform?: string
  scale?: number
}

export default function KingsClipPhoneThumbnail({
  videoSrc = '/media/video/t-reel.jpg',
  posterSrc = '/media/posters/t-reel.jpg',
  isGif = true, // Set to true if passing an image/.gif URL to videoSrc
  title = 'Tokyo Midnight Reel',
  ratio = '9:16',
  platform = 'Kings Space',
  scale = 1, // Adjust e.g. 0.75 or 0.85 to fit smaller thumbnail cards
}: KingsClipPhoneThumbnailProps) {
  return (
    <div
      className="kc-phone-thumbnail-wrapper"
      style={scale !== 1 ? { transform: `scale(${scale})`, transformOrigin: 'top center' } : undefined}
    >
      <div className="phone-device-frame">
        <div className="phone-notch">
          <span className="notch-speaker"></span>
          <span className="notch-camera"></span>
        </div>

        {/* Mobile Screen App UI */}
        <div className="phone-screen-content">
          {/* Mobile Header */}
          <div className="mobile-app-header">
            <div className="mobile-time">09:41</div>
            <div className="mobile-title-center">{title}</div>
            <button type="button" className="mobile-export-btn">
              Export
            </button>
          </div>

          {/* Mobile Viewport with looping video or GIF */}
          <div className="mobile-viewport-box">
            {isGif ? (
              <img
                src={videoSrc}
                alt="Mobile vertical creator reel preview"
                className="mobile-preview-img"
              />
            ) : (
              <video
                src={videoSrc}
                poster={posterSrc}
                autoPlay
                loop
                muted
                playsInline
                className="mobile-preview-img"
                aria-label="Mobile vertical creator reel preview"
              />
            )}
            <div className="mobile-aspect-badge">{ratio}</div>
            <div className="mobile-target-badge">{platform}</div>
          </div>

          {/* Mobile Mini Timeline */}
          <div className="mobile-timeline-area">
            <div className="mobile-timeline-header">
              <span className="timecode">00:00:14:08</span>
              <span className="fps-counter">60 FPS</span>
            </div>

            <div className="mobile-tracks-stack">
              <div className="m-track v2">
                <div className="m-clip text" style={{ width: '45%' }}>Dynamic Captions</div>
              </div>
              <div className="m-track v1">
                <div className="m-clip video" style={{ width: '80%' }}>Reel Main Cut</div>
              </div>
              <div className="m-track a1">
                <div className="m-clip audio" style={{ width: '90%' }}>Dialogue Audio</div>
              </div>
            </div>
          </div>

          {/* Mobile Bottom Action Bar */}
          <div className="mobile-bottom-bar">
            <button type="button" className="m-tool-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="6" cy="6" r="3" />
                <circle cx="6" cy="18" r="3" />
                <line x1="20" y1="4" x2="8.12" y2="15.88" />
                <line x1="14.47" y1="14.48" x2="20" y2="20" />
                <line x1="8.12" y1="8.12" x2="12" y2="12" />
              </svg>
              <span>Split</span>
            </button>
            <button type="button" className="m-tool-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2v2" />
                <path d="m4.93 4.93 1.41 1.41" />
                <path d="M20 12h2" />
                <path d="m19.07 4.93-1.41 1.41" />
                <path d="M2 12h2" />
                <path d="M16.24 7.76a6 6 0 1 0-8.49 8.49" />
                <path d="m14 10-3 3" />
              </svg>
              <span>Speed</span>
            </button>
            <button type="button" className="m-tool-btn active">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m18 2 4 4-14 14H4v-4L18 2z" />
                <path d="m15 5 4 4" />
              </svg>
              <span>Ultra Key</span>
            </button>
            <button type="button" className="m-tool-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
              </svg>
              <span>Audio</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

