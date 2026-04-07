import logo from '../logo.svg';
const logo1 = 'https://res.cloudinary.com/dcggiwav8/image/upload/q_auto/f_auto/v1775453467/image-removebg-preview_1_mgqqro.png';



// Template 1: Classic Professional (Original)
export function getClassicSignature(name, designation, email, phone, website) {
  return `<table cellpadding="0" cellspacing="0" border="0" width="620" style="width:620px;font-family:Arial,sans-serif;border:1.5px solid #7B3FBE;border-radius:6px;overflow:hidden;background:#ffffff;table-layout:fixed;">
  <tr>
    <td width="230" style="width:230px;padding:16px 10px 10px 14px;vertical-align:middle;background:#ffffff;">
      <table cellpadding="0" cellspacing="0" border="0">
        <tr>
          <td style="vertical-align:middle;padding-right:10px;">
            <img src="${logo}" width="65" height="65" alt="Legacy Global Bank Logo" style="display:block;"/>
          </td>
          <td style="vertical-align:middle;">
            <div style="font-size:14px;font-weight:700;color:#1a1a1a;font-family:Arial,sans-serif;white-space:nowrap;margin-bottom:4px;">${name}</div>
            <div style="font-size:13px;color:#1a1a1a;font-family:Arial,sans-serif;white-space:nowrap;">${designation}</div>
          </td>
        </tr>
      </table>
    </td>
    <td width="390" style="width:390px;padding:16px 14px 10px 10px;vertical-align:middle;background:#ffffff;">
      <table cellpadding="0" cellspacing="0" border="0" width="366" style="width:366px;">
        <tr>
          <td width="36" style="width:36px;vertical-align:middle;padding-right:4px;">
            <span style="font-size:24px;color:#5B2D8E;font-weight:900;line-height:1;display:block;">&#171;&#171;</span>
          </td>
          <td style="vertical-align:middle;padding:0 6px;">
            <div style="height:2px;background:linear-gradient(to right,#5B2D8E,#8B6914);font-size:0;line-height:0;">&nbsp;</div>
          </td>
          <td width="110" style="width:110px;vertical-align:middle;text-align:right;white-space:nowrap;">
            <span style="font-size:20px;font-weight:900;font-family:Georgia,serif;letter-spacing:2px;color:#1a1a1a;">LEGA</span><span style="font-size:20px;font-weight:900;font-family:Georgia,serif;letter-spacing:2px;color:#B8860B;">CY</span>
          </td>
        </tr>
      </table>
    </td>
  </tr>
  <tr>
    <td width="230" style="width:230px;padding:4px 10px 14px 14px;vertical-align:top;background:#ffffff;">
      <table cellpadding="0" cellspacing="0" border="0" style="margin-bottom:8px;">
        <tr>
          <td style="padding-right:7px;vertical-align:middle;">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#B8860B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
          </td>
          <td style="vertical-align:middle;font-size:12.5px;font-family:Arial,sans-serif;white-space:nowrap;"><a href="http://${website}" target="_blank" style="color:#1a1a1a;text-decoration:none;font-size:12.5px;font-family:Arial,sans-serif;">${website}</a></td>
        </tr>
      </table>
      <table cellpadding="0" cellspacing="0" border="0">
        <tr>
          <td style="padding-right:7px;vertical-align:middle;">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#B8860B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
          </td>
          <td style="vertical-align:middle;font-size:12.5px;font-family:Arial,sans-serif;white-space:nowrap;"><a href="mailto:${email}" style="color:#1a1a1a;text-decoration:none;font-size:12.5px;font-family:Arial,sans-serif;">${email}</a></td>
        </tr>
      </table>
    </td>
    <td width="390" style="width:390px;padding:4px 14px 14px 10px;vertical-align:middle;background:#ffffff;">
      <table cellpadding="0" cellspacing="0" border="0">
        <tr>
          <td style="padding-right:8px;vertical-align:middle;">
            <table cellpadding="0" cellspacing="0" border="0" style="width:26px;height:26px;background:#D4A017;border-radius:50%;overflow:hidden;">
              <tr><td style="text-align:center;vertical-align:middle;">
                <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="white"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/></svg>
              </td></tr>
            </table>
          </td>
          <td style="vertical-align:middle;font-size:13px;color:#1a1a1a;font-family:Arial,sans-serif;white-space:nowrap;">${phone}</td>
        </tr>
      </table>
    </td>
  </tr>
  <tr>
    <td colspan="2" style="padding:0;background:#ffffff;">
      <table cellpadding="0" cellspacing="0" border="0" width="620" style="width:620px;table-layout:fixed;">
        <tr>
          <td width="220" style="width:220px;background:#ffffff;padding:0;height:50px;">&nbsp;</td>
          <td width="400" style="width:400px;background:linear-gradient(135deg,#7A5C0A 0%,#C9A227 35%,#D4A017 65%,#9A7010 100%);border-radius:50px 0 0 0;padding:0 20px 0 36px;height:50px;vertical-align:middle;">
            <table cellpadding="0" cellspacing="0" border="0" width="100%">
              <tr>
                <td style="vertical-align:middle;white-space:nowrap;text-align:center;">
                  <span style="font-size:14px;font-weight:700;color:#FFD700;font-family:Arial,sans-serif;letter-spacing:2.5px;">Lead . Connect . Earn</span>
                  <span style="display:inline-block;margin:0 5px;vertical-align:middle;">
                    <svg width="28" height="18" viewBox="0 0 28 18" fill="none" xmlns="http://www.w3.org/2000/svg" style="display:block;">
                      <path d="M6 2L12 9L6 16" stroke="#002080" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
                      <path d="M16 2L22 9L16 16" stroke="#002080" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </span>
                  <span style="font-size:14px;font-weight:700;color:#FFD700;font-family:Georgia,serif;font-style:italic;letter-spacing:1px;">Legacy</span>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`.trim();
}

// Template 2: Modern Minimal
export function getModernMinimalSignature(name, designation, email, phone, website) {
  return `<table cellpadding="0" cellspacing="0" border="0" width="500" style="width:500px;font-family:'Segoe UI',Arial,sans-serif;background:#ffffff;">
  <tr>
    <td style="padding:20px 0;border-bottom:3px solid #7B3FBE;">
      <table cellpadding="0" cellspacing="0" border="0" width="100%">
        <tr>
          <td style="vertical-align:middle;">
            <div style="font-size:22px;font-weight:600;color:#1a1a1a;letter-spacing:-0.5px;">${name}</div>
            <div style="font-size:13px;color:#7B3FBE;text-transform:uppercase;letter-spacing:1px;margin-top:4px;">${designation}</div>
          </td>
          <td width="80" style="vertical-align:middle;text-align:right;">
            <img src="${logo}" width="60" height="60" alt="Legacy Global Bank" style="display:block;"/>
          </td>
        </tr>
      </table>
    </td>
  </tr>
  <tr>
    <td style="padding:15px 0;">
      <table cellpadding="0" cellspacing="0" border="0">
        <tr>
          <td style="padding-right:20px;">
            <a href="mailto:${email}" style="color:#444;text-decoration:none;font-size:13px;">${email}</a>
          </td>
          <td style="padding-right:20px;color:#7B3FBE;">|</td>
          <td style="padding-right:20px;">
            <span style="color:#444;font-size:13px;">${phone}</span>
          </td>
          <td style="padding-right:20px;color:#7B3FBE;">|</td>
          <td>
            <a href="http://${website}" target="_blank" style="color:#444;text-decoration:none;font-size:13px;">${website}</a>
          </td>
        </tr>
      </table>
    </td>
  </tr>
  <tr>
    <td style="padding-top:10px;">
      <span style="font-size:11px;color:#888;font-style:italic;">Legacy Global Bank — Lead. Connect. Earn.</span>
    </td>
  </tr>
</table>`.trim();
}

// Template 3: Elegant Vertical
export function getElegantVerticalSignature(name, designation, email, phone, website) {
  return `<table cellpadding="0" cellspacing="0" border="0" width="280" style="width:280px;font-family:Georgia,serif;background:#ffffff;">
  <tr>
    <td style="text-align:center;padding:20px;background:linear-gradient(135deg,#5B2D8E 0%,#7B3FBE 100%);border-radius:8px 8px 0 0;">
      <img src="${logo}" width="70" height="70" alt="Legacy Global Bank" style="display:block;margin:0 auto;border-radius:50%;background:white;padding:5px;"/>
    </td>
  </tr>
  <tr>
    <td style="text-align:center;padding:20px;background:#fafafa;border-left:2px solid #5B2D8E;border-right:2px solid #5B2D8E;">
      <div style="font-size:18px;font-weight:bold;color:#1a1a1a;margin-bottom:5px;">${name}</div>
      <div style="font-size:12px;color:#7B3FBE;text-transform:uppercase;letter-spacing:2px;">${designation}</div>
    </td>
  </tr>
  <tr>
    <td style="padding:15px 20px;background:#f5f5f5;border-left:2px solid #5B2D8E;border-right:2px solid #5B2D8E;">
      <table cellpadding="0" cellspacing="0" border="0" width="100%">
        <tr>
          <td style="padding:5px 0;font-size:12px;color:#444;">
            <span style="color:#7B3FBE;">&#9993;</span> <a href="mailto:${email}" style="color:#444;text-decoration:none;">${email}</a>
          </td>
        </tr>
        <tr>
          <td style="padding:5px 0;font-size:12px;color:#444;">
            <span style="color:#7B3FBE;">&#9742;</span> ${phone}
          </td>
        </tr>
        <tr>
          <td style="padding:5px 0;font-size:12px;color:#444;">
            <span style="color:#7B3FBE;">&#127760;</span> <a href="http://${website}" target="_blank" style="color:#444;text-decoration:none;">${website}</a>
          </td>
        </tr>
      </table>
    </td>
  </tr>
  <tr>
    <td style="text-align:center;padding:12px;background:#5B2D8E;border-radius:0 0 8px 8px;">
      <span style="font-size:11px;color:#FFD700;letter-spacing:1px;">Lead • Connect • Earn</span>
    </td>
  </tr>
</table>`.trim();
}

// Template 4: Corporate Dark
export function getCorporateDarkSignature(name, designation, email, phone, website) {
  return `<table cellpadding="0" cellspacing="0" border="0" width="600" style="width:600px;font-family:Arial,sans-serif;background:#1a1a1a;border-radius:8px;overflow:hidden;">
  <tr>
    <td style="padding:25px;">
      <table cellpadding="0" cellspacing="0" border="0" width="100%">
        <tr>
          <td width="70" style="vertical-align:middle;">
            <img src="${logo}" width="60" height="60" alt="Legacy Global Bank" style="display:block;border-radius:4px;background:white;padding:3px;"/>
          </td>
          <td style="vertical-align:middle;padding-left:20px;">
            <div style="font-size:20px;font-weight:700;color:#ffffff;">${name}</div>
            <div style="font-size:13px;color:#D4A017;margin-top:3px;">${designation}</div>
          </td>
          <td style="vertical-align:middle;text-align:right;">
            <div style="font-size:16px;font-weight:700;color:#D4A017;letter-spacing:1px;">LEGACY</div>
            <div style="font-size:10px;color:#888;letter-spacing:2px;">GLOBAL BANK</div>
          </td>
        </tr>
      </table>
    </td>
  </tr>
  <tr>
    <td style="padding:0 25px 20px;">
      <table cellpadding="0" cellspacing="0" border="0" width="100%" style="border-top:1px solid #333;padding-top:15px;">
        <tr>
          <td>
            <table cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td style="padding-right:25px;">
                  <a href="mailto:${email}" style="color:#ccc;text-decoration:none;font-size:12px;">${email}</a>
                </td>
                <td style="padding-right:25px;">
                  <span style="color:#D4A017;font-size:12px;">${phone}</span>
                </td>
                <td>
                  <a href="http://${website}" target="_blank" style="color:#ccc;text-decoration:none;font-size:12px;">${website}</a>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </td>
  </tr>
  <tr>
    <td style="padding:12px 25px;background:#D4A017;">
      <span style="font-size:11px;color:#1a1a1a;font-weight:600;letter-spacing:1.5px;">LEAD . CONNECT . EARN </span>
    </td>
  </tr>
</table>`.trim();
}

// Template 5: Compact Card
export function getCompactCardSignature(name, designation, email, phone, website) {
  return `<table cellpadding="0" cellspacing="0" border="0" width="450" style="width:450px;font-family:'Helvetica Neue',Arial,sans-serif;background:#ffffff;border:1px solid #e0e0e0;border-left:4px solid #7B3FBE;box-shadow:0 2px 8px rgba(0,0,0,0.1);">
  <tr>
    <td style="padding:18px;">
      <table cellpadding="0" cellspacing="0" border="0" width="100%">
        <tr>
          <td style="vertical-align:top;">
            <div style="font-size:16px;font-weight:600;color:#1a1a1a;">${name}</div>
            <div style="font-size:11px;color:#7B3FBE;text-transform:uppercase;letter-spacing:0.5px;margin:3px 0 10px;">${designation}</div>
            <table cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td style="font-size:11px;color:#666;padding:2px 0;">
                  <a href="mailto:${email}" style="color:#666;text-decoration:none;">${email}</a>
                </td>
              </tr>
              <tr>
                <td style="font-size:11px;color:#666;padding:2px 0;">${phone}</td>
              </tr>
              <tr>
                <td style="font-size:11px;color:#666;padding:2px 0;">
                  <a href="http://${website}" target="_blank" style="color:#666;text-decoration:none;">${website}</a>
                </td>
              </tr>
            </table>
          </td>
          <td width="60" style="vertical-align:top;text-align:right;">
            <img src="${logo}" width="50" height="50" alt="Legacy" style="display:block;"/>
            <div style="font-size:9px;color:#7B3FBE;margin-top:5px;font-weight:600;">LEGACY</div>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`.trim();
}

// Template 6: Luxury Wave (Reference style)
// export function getLuxuryWaveSignature(name, designation, email, phone, website) {
//   return `<table cellpadding="0" cellspacing="0" border="0" width="480" style="width:480px;font-family:'Segoe UI',Arial,sans-serif;background:#1b1f26;border-radius:10px;overflow:hidden;table-layout:fixed;">
//   <tr>
//     <td style="padding:20px 18px; padding-bottom:1px; padding-top:1px;">
//       <table cellpadding="0" cellspacing="0" border="0" width="100%" style="table-layout:fixed;">
//         <tr>
//           <td width="180" style="width:180px;vertical-align:middle;">
//             <table cellpadding="0" cellspacing="0" border="0">
//               <tr>
//                 <td style="vertical-align:middle;">
//                   <img src="${logo}" width="40" height="40" alt="Legacy" style="display:block;"/>
//                 </td>
//               </tr>
//               <tr>
//                 <td style="vertical-align:middle;padding-top:8px;">
//                   <div style="font-size:10px;color:#c9a227;letter-spacing:2px;font-weight:700;text-transform:uppercase;">LEGACY GLOBAL BANK</div>
//                   <div style="font-size:14px;color:#d9c07a;letter-spacing:1px;font-weight:800;text-transform:uppercase;margin-top:4px;">LEGACY</div>
//                 </td>
//               </tr>
//             </table>
//           </td>

//           <td width="36" style="width:36px;vertical-align:middle;padding:0;">
//             <div style="width:10px;height:150px;margin:0 auto;background:linear-gradient(to bottom,#7A5C0A 0%,#D4A017 45%,#D4A017 55%,#9A7010 100%);border-radius:999px;">&nbsp;</div>
//           </td>

//           <td style="vertical-align:middle;padding-left:4px;">
//             <div style="text-align:right;">
//               <div style="font-size:18px;font-weight:700;color:#d9c07a;letter-spacing:0.3px;">${name}</div>
//               <div style="font-size:11px;color:#a7a7a7;margin-top:3px;">${designation}</div>
//             </div>

//             <table cellpadding="0" cellspacing="0" border="0" align="right" style="margin-top:10px;">
//               <tr>
//                 <td style="padding:4px 0;white-space:nowrap;">
//                   <span style="display:inline-block;width:18px;height:18px;background:#c9a227;border-radius:3px;text-align:center;vertical-align:middle;">
//                     <span style="color:#1b1f26;font-size:10px;line-height:18px;display:block;">☎</span>
//                   </span>
//                   <span style="color:#dcdcdc;font-size:11px;margin-left:8px;vertical-align:middle;">${phone}</span>
//                 </td>
//               </tr>
//               <tr>
//                 <td style="padding:4px 0;white-space:nowrap;">
//                   <span style="display:inline-block;width:18px;height:18px;background:#c9a227;border-radius:3px;text-align:center;vertical-align:middle;">
//                     <span style="color:#1b1f26;font-size:10px;line-height:18px;display:block;">✉</span>
//                   </span>
//                   <a href="mailto:${email}" style="color:#dcdcdc;text-decoration:none;font-size:11px;margin-left:8px;vertical-align:middle;display:inline-block;">${email}</a>
//                 </td>
//               </tr>
//               <tr>
//                 <td style="padding:4px 0;white-space:nowrap;">
//                   <span style="display:inline-block;width:18px;height:18px;background:#c9a227;border-radius:3px;text-align:center;vertical-align:middle;">
//                     <span style="color:#1b1f26;font-size:10px;line-height:18px;display:block;">⌁</span>
//                   </span>
//                   <a href="http://${website}" target="_blank" style="color:#dcdcdc;text-decoration:none;font-size:11px;margin-left:8px;vertical-align:middle;display:inline-block;">${website}</a>
//                 </td>
//               </tr>
//             </table>
//           </td>
//         </tr>
//       </table>
//     </td>
//   </tr>
// </table>`.trim();
// }

export function getLuxuryWaveSignature(name, designation, email, phone, website) {
  return `<table cellpadding="0" cellspacing="0" border="0" width="480" style="width:480px;font-family:'Segoe UI',Arial,sans-serif;background:#1b1f26;border-radius:10px;overflow:hidden;table-layout:fixed;">
  <tr>
    <td style="padding:20px 18px; padding-bottom:1px; padding-top:1px;">
      <table cellpadding="0" cellspacing="0" border="0" width="100%" style="table-layout:fixed;">
        <tr>
          <td width="180" style="width:180px;vertical-align:middle;">
            <table cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td style="vertical-align:middle;">
                  <img src="${logo}" width="40" height="40" alt="Legacy" style="display:block;"/>
                </td>
              </tr>
              <tr>
                <td style="vertical-align:middle;padding-top:8px;">
                  <div style="font-size:10px;color:#c9a227;letter-spacing:2px;font-weight:700;text-transform:uppercase;">LEGACY GLOBAL BANK</div>
                  <div style="font-size:14px;color:#d9c07a;letter-spacing:1px;font-weight:800;text-transform:uppercase;margin-top:4px;">LEGACY</div>
                </td>
              </tr>
            </table>
          </td>

          <td width="36" style="width:100px;vertical-align:middle;padding:0;">
            <div style="width:100px;height:150px;background:linear-gradient(110deg,transparent 42%,#7A5C0A 46%,#D4A017 50%,#9A7010 54%,transparent 58%);">&nbsp;</div>
          </td>

          <td style="vertical-align:middle;padding-left:4px;">
            <div style="text-align:right;">
              <div style="font-size:18px;font-weight:700;color:#d9c07a;letter-spacing:0.3px;">${name}</div>
              <div style="font-size:11px;color:#a7a7a7;margin-top:3px;">${designation}</div>
            </div>

            <table cellpadding="0" cellspacing="0" border="0" align="right" style="margin-top:10px;">
              <tr>
                <td style="padding:4px 0;white-space:nowrap;">
                  <span style="display:inline-block;width:18px;height:18px;background:#c9a227;border-radius:3px;text-align:center;vertical-align:middle;">
                    <span style="color:#1b1f26;font-size:10px;line-height:18px;display:block;">☎</span>
                  </span>
                  <span style="color:#dcdcdc;font-size:11px;margin-left:8px;vertical-align:middle;">${phone}</span>
                </td>
              </tr>
              <tr>
                <td style="padding:4px 0;white-space:nowrap;">
                  <span style="display:inline-block;width:18px;height:18px;background:#c9a227;border-radius:3px;text-align:center;vertical-align:middle;">
                    <span style="color:#1b1f26;font-size:10px;line-height:18px;display:block;">✉</span>
                  </span>
                  <a href="mailto:${email}" style="color:#dcdcdc;text-decoration:none;font-size:11px;margin-left:8px;vertical-align:middle;display:inline-block;">${email}</a>
                </td>
              </tr>
              <tr>
                <td style="padding:4px 0;white-space:nowrap;">
                  <span style="display:inline-block;width:18px;height:18px;background:#c9a227;border-radius:3px;text-align:center;vertical-align:middle;">
                    <span style="color:#1b1f26;font-size:10px;line-height:18px;display:block;">⌁</span>
                  </span>
                  <a href="http://${website}" target="_blank" style="color:#dcdcdc;text-decoration:none;font-size:11px;margin-left:8px;vertical-align:middle;display:inline-block;">${website}</a>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`.trim();
}
// Template 7: Premium Dark (Reference style)
export function getPremiumDarkSignature(name, designation, email, phone, website) {
  return `<table cellpadding="0" cellspacing="0" border="0" width="550" style="width:550px;font-family:'Segoe UI',Arial,sans-serif;background:#1a1a1a;border-radius:12px;overflow:hidden;">
  <tr>
    <td style="padding:30px;">
      <table cellpadding="0" cellspacing="0" border="0" width="100%">
        <tr>
          <td style="vertical-align:middle;">
            <table cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td style="padding-bottom:15px;">
                  <table cellpadding="0" cellspacing="0" border="0">
                    <tr>
                      <td style="width:32px;height:32px;background:#D4A017;border-radius:50%;text-align:center;vertical-align:middle;overflow:hidden;">
                        <img src="${logo1}" width="32" height="32" alt="L" style="display:block;border-radius:50%;"/>
                      </td>
                      <td style="padding-left:10px;font-size:12px;color:#888;letter-spacing:2px;text-transform:uppercase;">LEGACY GLOBAL BANK</td>
                    </tr>
                  </table>
                </td>
              </tr>
              <tr>
                <td>
                  <div style="font-size:28px;font-weight:600;color:#ffffff;letter-spacing:-0.5px;">${name}</div>
                  <div style="font-size:14px;color:#888;margin-top:5px;">${designation}</div>
                </td>
              </tr>
            </table>
          </td>
          <td width="120" style="vertical-align:middle;text-align:right;">
            <table cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td style="width:100px;height:100px;border:3px solid #D4A017;border-radius:50%;padding:3px;overflow:hidden;background:#fff;">
                  <img src="${logo1}" width="100" height="100" alt="Legacy" style="display:block;border-radius:50%;"/>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
      <table cellpadding="0" cellspacing="0" border="0" width="100%" style="margin-top:20px;">
        <tr>
          <td>
            <table cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td style="padding-bottom:10px;">
                  <table cellpadding="0" cellspacing="0" border="0">
                    <tr>
                      <td style="width:28px;height:28px;background:#2a2a2a;border-radius:50%;text-align:center;vertical-align:middle;">
                        <span style="color:#D4A017;font-size:12px;">&#9742;</span>
                      </td>
                      <td style="padding-left:12px;font-size:13px;color:#fff;">${phone}</td>
                    </tr>
                  </table>
                </td>
              </tr>
              <tr>
                <td style="padding-bottom:10px;">
                  <table cellpadding="0" cellspacing="0" border="0">
                    <tr>
                      <td style="width:28px;height:28px;background:#2a2a2a;border-radius:50%;text-align:center;vertical-align:middle;">
                        <span style="color:#D4A017;font-size:12px;">&#127760;</span>
                      </td>
                      <td style="padding-left:12px;font-size:13px;color:#fff;">
                        <a href="http://${website}" target="_blank" style="color:#fff;text-decoration:none;">${website}</a>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              <tr>
                <td>
                  <table cellpadding="0" cellspacing="0" border="0">
                    <tr>
                      <td style="width:28px;height:28px;background:#2a2a2a;border-radius:50%;text-align:center;vertical-align:middle;">
                        <span style="color:#D4A017;font-size:12px;">&#9993;</span>
                      </td>
                      <td style="padding-left:12px;font-size:13px;color:#fff;">
                        <a href="mailto:${email}" style="color:#fff;text-decoration:none;">${email}</a>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </td>
  </tr>
  <tr>
    <td style="padding:0;">
      <table cellpadding="0" cellspacing="0" border="0" width="100%" style="background:linear-gradient(135deg,#7A5C0A 0%,#C9A227 35%,#D4A017 65%,#9A7010 100%);padding:12px 30px;">
        <tr>
          <td style="text-align:center;vertical-align:middle;">
            <span style="font-size:11px;font-weight:600;color:#1a1a1a;letter-spacing:3px;text-transform:uppercase;">LEAD</span>
            <span style="font-size:14px;color:#1a1a1a;margin:0 8px;">&#8250;</span>
            <span style="font-size:11px;font-weight:600;color:#1a1a1a;letter-spacing:3px;text-transform:uppercase;">CONNECT</span>
            <span style="font-size:14px;color:#1a1a1a;margin:0 8px;">&#8250;</span>
            <span style="font-size:11px;font-weight:600;color:#1a1a1a;letter-spacing:3px;text-transform:uppercase;">EARN</span>
            <span style="display:inline-block;margin:0 8px;vertical-align:middle;">
              <svg width="20" height="12" viewBox="0 0 20 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 1L10 6L4 11" stroke="#1a1a1a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M11 1L17 6L11 11" stroke="#1a1a1a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </span>
            <span style="font-size:11px;font-weight:700;color:#1a1a1a;letter-spacing:3px;text-transform:uppercase;">LEGACY</span>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>`.trim();
}

// Main export function with template selector
export function getSignatureHTML(name, designation, email, phone, website, template = 'classic') {
  switch (template) {
    case 'luxury':
      return getLuxuryWaveSignature(name, designation, email, phone, website);
    case 'premium':
      return getPremiumDarkSignature(name, designation, email, phone, website);
    case 'modern':
      return getModernMinimalSignature(name, designation, email, phone, website);
    case 'elegant':
      return getElegantVerticalSignature(name, designation, email, phone, website);
    case 'corporate':
      return getCorporateDarkSignature(name, designation, email, phone, website);
    case 'compact':
      return getCompactCardSignature(name, designation, email, phone, website);
    case 'classic':
    default:
      return getClassicSignature(name, designation, email, phone, website);
  }
}

export const templates = [
  { id: 'classic', name: 'Classic Professional', description: 'Original design with full branding' },
  { id: 'luxury', name: 'Luxury Wave', description: 'Dark and gold wave design' },
  { id: 'premium', name: 'Premium Dark', description: 'Dark theme with profile photo placeholder' },
  { id: 'modern', name: 'Modern Minimal', description: 'Clean, simple, and professional' },
  { id: 'elegant', name: 'Elegant Vertical', description: 'Card-style vertical layout' },
  { id: 'corporate', name: 'Corporate Dark', description: 'Dark theme with gold accents' },
  { id: 'compact', name: 'Compact Card', description: 'Small footprint, essential info only' },
];
