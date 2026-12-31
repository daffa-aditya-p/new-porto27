// The portrait is the original GitHub avatar. The projected silhouette and scan
// lines live in the page so the source pixels can always be inspected.
export default function Portrait() {
  return (
    <div className="portrait" role="img" aria-label="Daffa Aditya Pratama">
      <svg className="defs" viewBox="0 0 460 460" aria-hidden="true">
        <defs>
          <clipPath id="silhouette" clipPathUnits="objectBoundingBox">
            <path
              transform="scale(.00217391304)"
              d="M101 460 120 403 Q100 409 90 398 Q77 380 86 352 Q95 326 108 317 L132 302 135 290 142 285 Q151 272 156 260 Q158 253 168 251 Q175 235 186 240 Q198 244 194 259 L193 267 L202 260 Q207 253 197 233 L188 217 Q184 209 186 202 L186 197 Q185 193 188 187 L191 181 Q188 176 194 170 Q197 159 204 151 Q205 146 213 143 Q224 135 239 138 Q260 141 272 157 Q286 179 273 204 L265 217 Q261 225 267 238 L272 240 278 244 Q301 246 318 258 L336 271 Q350 286 352 309 L356 361 354 375 Q365 401 351 433 L345 460Z"
            />
          </clipPath>
        </defs>
      </svg>
      <div className="print">
        <div className="photo" />
        <div className="scan" />
        <div className="echo" />
      </div>
    </div>
  );
}
