
import logo from '../logo.svg';
export function getSignatureHTML(name, designation, email, phone, website) {
  return `<table cellpadding="0" cellspacing="0" border="0" width="620" style="width:620px;font-family:Arial,sans-serif;border:1.5px solid #7B3FBE;border-radius:6px;overflow:hidden;background:#ffffff;table-layout:fixed;">
  <tr>
    <td width="230" style="width:230px;padding:16px 10px 10px 14px;vertical-align:middle;background:#ffffff;">
      <table cellpadding="0" cellspacing="0" border="0">
        <tr>
          <td style="vertical-align:middle;padding-right:10px;">
            <img src="${logo}" width="65" height="65" alt="Legacy Global Bank Logo" style="display:block;"/>
          </td>
          <td style="vertical-align:middle;">
            <div style="font-size:14px;font-weight:700;color:#1a1a1a;font-family:Arial,sans-serif;white-space:nowrap;margin-bottom:4px;">Name: ${name}</div>
            <div style="font-size:13px;color:#1a1a1a;font-family:Arial,sans-serif;white-space:nowrap;">Designation : ${designation}</div>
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
                  <span style="font-size:15px;color:#5B2D8E;margin:0 5px;letter-spacing:-1px;">&#9658;&#9658;&#9658;</span>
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

