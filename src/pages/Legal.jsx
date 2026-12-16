import { PageHero } from '../components/ui';
import { PHOTO_CREDITS } from '../data/photoCredits';

export function Disclaimer() {
  return (
    <>
    <PageHero title="Disclaimer" crumbs={[{ label: 'Disclaimer' }]} compact />
    <section className="legal">
      <div className="container legal__inner">
        <p>
          The information provided by Tenaro Global EPC Private Limited (“we”, “us” or “our”) on{' '}
          <a href="https://tenaroglobal.com/" target="_blank" rel="noopener noreferrer">https://tenaroglobal.com/</a> (the
          “Site”) is for general informational purposes only. All information on the Site is provided in good faith;
          however, we make no representation or warranty of any kind, express or implied, regarding the accuracy,
          adequacy, validity, reliability, availability, or completeness of any information on the Site.
        </p>
        <p>
          UNDER NO CIRCUMSTANCE SHALL WE HAVE ANY LIABILITY TO YOU FOR ANY LOSS OR DAMAGE OF ANY KIND INCURRED AS A
          RESULT OF THE USE OF THE. YOUR USE OF THE SITE AND YOUR RELIANCE ON ANY INFORMATION ON THE SITE ISSOLELY AT
          YOUR OWN RISK.
        </p>

        <h2 id="photo-credits">Photo credits</h2>
        <p>
          Some photographs on this Site are used under Creative Commons licences. They have been resized and cropped
          for the Site.
        </p>
        <ul>
          {PHOTO_CREDITS.map((c) => (
            <li key={c.file}>
              {c.usedFor}: “
              <a href={c.source} target="_blank" rel="noopener noreferrer">
                {c.title}
              </a>
              ”{c.author ? ` by ${c.author}` : ''},{' '}
              <a href={c.licenceUrl} target="_blank" rel="noopener noreferrer">
                {c.licence}
              </a>
              .
            </li>
          ))}
        </ul>
      </div>
    </section>
    </>
  );
}

const TOC = [
  ['infocollect', '1. WHAT INFORMATION DO WE COLLECT?'],
  ['infouse', '2. HOW DO WE PROCESS YOUR INFORMATION?'],
  ['whoshare', '3. WHEN AND WITH WHOM DO WE SHARE YOUR PERSONAL INFORMATION?'],
  ['cookies', '4. DO WE USE COOKIES AND OTHER TRACKING TECHNOLOGIES?'],
  ['inforetain', '5. HOW LONG DO WE KEEP YOUR INFORMATION?'],
  ['infosafe', '6. HOW DO WE KEEP YOUR INFORMATION SAFE?'],
  ['infominors', '7. DO WE COLLECT INFORMATION FROM MINORS?'],
  ['privacyrights', '8. WHAT ARE YOUR PRIVACY RIGHTS?'],
  ['DNT', '9. CONTROLS FOR DO-NOT-TRACK FEATURES'],
  ['caresidents', '10. DO CALIFORNIA RESIDENTS HAVE SPECIFIC PRIVACY RIGHTS?'],
  ['policyupdates', '11. DO WE MAKE UPDATES TO THIS NOTICE?'],
  ['contact', '12. HOW CAN YOU CONTACT US ABOUT THIS NOTICE?'],
  ['request', '13. HOW CAN YOU REVIEW, UPDATE, OR DELETE THE DATA WE COLLECT FROM YOU?'],
];

const InShort = ({ children }) => (
  <p>
    <strong><em>In Short: </em></strong>
    <em>{children}</em>
  </p>
);

export function PrivacyPolicy() {
  return (
    <>
    <PageHero title="Privacy Policy" crumbs={[{ label: 'Privacy Policy' }]} compact />
    <section className="legal">
      <div className="container legal__inner">

        <p>
          <strong>Last updated April 13, 2026</strong> This privacy notice for Tenaro Global EPC Private Limited
          (‘<strong>Company</strong>’, ‘<strong>we</strong>’, ‘<strong>us</strong>’ or ‘<strong>our</strong>’)
          describes how and why we might collect, store, use and/or share (‘<strong>process</strong>’) your information
          when you use our services (‘<strong>Services</strong>’), such as when you:
        </p>
        <ul className="square">
          <li>
            Visit our website at <a href="https://tenaroglobal.com/" target="_blank" rel="noopener noreferrer">https://tenaroglobal.com/,</a>{' '}
            or any website of ours that links to this privacy notice
          </li>
          <li>Engage with us in other related ways, including any sales, marketing, or events</li>
        </ul>
        <p>
          <strong>Questions or concerns? </strong>Reading this privacy notice will help you understand your privacy
          rights and choices. If you do not agree with our policies and practices, please do not use our Services. If
          you still have any questions or concerns, please contact us at info@tenaroglobal.com.
        </p>

        <p>
          <strong>SUMMARY OF KEY POINTS</strong>{' '}
          <strong><em>This summary provides key points from our privacy notice, but you can find out more details about any of these topics by clicking the link following each key point or by using our </em></strong>
          <a href="#toc">table of contents</a>
          <strong><em> below to find the section you are looking for.</em></strong>
        </p>
        <p>
          <strong>What personal information do we process?</strong> When you visit, use, or navigate our Services, we
          may process personal information depending on how you interact with Tenaro Global EPC Private Limited, the
          choices you make, and the products and features you use. Learn more about{' '}
          <a href="#infocollect">personal information you disclose to us.</a>
        </p>
        <p>
          <strong>Do we process any sensitive personal information?</strong> We do not process sensitive personal
          information.
        </p>
        <p>
          <strong>Do we receive any information from third parties?</strong> We do not receive any information from
          third parties.
        </p>
        <p>
          <strong>How do we process your information?</strong> We process your information to provide, improve, and
          administer our Services, communicate with you, for security and fraud prevention, and to comply with law. We
          may also process your information for other purposes with your consent. We process your information only when
          we have a valid legal reason to do so. Learn more about <a href="#infouse">how we process your information.</a>
        </p>
        <p>
          <strong>In what situations and with which parties do we share personal information?</strong> We may share
          information in specific situations and with specific third parties. Learn more about{' '}
          <a href="#whoshare">when and with whom we share your personal information.</a>
        </p>
        <p>
          <strong>How do we keep your information safe?</strong> We have organisational and technical processes and
          procedures in place to protect your personal information. However, no electronic transmission over the
          internet or information storage technology can be guaranteed to be 100% secure, so we cannot promise or
          guarantee that hackers, cybercriminals, or other unauthorised third parties will not be able to defeat our
          security and improperly collect, access, steal, or modify your information. Learn more about{' '}
          <a href="#infosafe">how we keep your information safe.</a>
        </p>
        <p>
          <strong>What are your rights?</strong> Depending on where you are located geographically, the applicable
          privacy law may mean you have certain rights regarding your personal information. Learn more about{' '}
          <a href="#privacyrights">your privacy rights.</a>
        </p>
        <p>
          <strong>How do you exercise your rights?</strong> The easiest way to exercise your rights is by submitting a{' '}
          <a href="https://app.termly.io/notify/3e618697-7ad2-42d8-b51a-56135a8e550d" target="_blank" rel="noopener noreferrer">data subject access request</a>,
          or by contacting us. We will consider and act upon any request in accordance with applicable data protection
          laws. Want to learn more about what Tenaro Global EPC Private Limited does with any information we collect?{' '}
          <a href="#toc">Review the privacy notice in full.</a>
        </p>

        <p id="toc"><strong>TABLE OF CONTENTS</strong></p>
        {TOC.map(([id, label]) => (
          <p key={id} className="toc-item">
            <a href={`#${id}`}>{label}</a>
          </p>
        ))}

        <h4 id="infocollect">1. WHAT INFORMATION DO WE COLLECT?</h4>
        <p><strong>Personal information you disclose to us</strong></p>
        <InShort>We collect personal information that you provide to us.</InShort>
        <p>
          We collect personal information that you voluntarily provide to us when you express an interest in obtaining
          information about us or our products and Services, when you participate in activities on the Services, or
          otherwise when you contact us.
        </p>
        <p>
          <strong>Personal Information Provided by You.</strong> The personal information that we collect depends on
          the context of your interactions with us and the Services, the choices you make, and the products and features
          you use. The personal information we collect may include the following:
        </p>
        <ul>
          <li>names</li>
          <li>phone numbers</li>
          <li>email addresses</li>
          <li>usernames</li>
        </ul>
        <p>
          <strong>Sensitive Information.</strong> We do not process sensitive information. All personal information
          that you provide to us must be true, complete, and accurate, and you must notify us of any changes to such
          personal information.
        </p>

        <h4 id="infouse">2. HOW DO WE PROCESS YOUR INFORMATION?</h4>
        <InShort>
          We process your information to provide, improve, and administer our Services, communicate with you, for
          security and fraud prevention, and to comply with law. We may also process your information for other
          purposes with your consent.
        </InShort>
        <p>
          <strong>We process your personal information for a variety of reasons, depending on how you interact with our Services, including:</strong>
        </p>
        <ul className="square">
          <li>
            <strong>To enable user-to-user communications. </strong>We may process your information if you choose to use
            any of our offerings that allow for communication with another user.
          </li>
          <li>
            <strong>To send you marketing and promotional communications. </strong>We may process the personal
            information you send to us for our marketing purposes, if this is in accordance with your marketing
            preferences. You can opt out of our marketing emails at any time. For more information, see{' '}
            ‘<a href="#privacyrights">WHAT ARE YOUR PRIVACY RIGHTS?</a>’ below.
          </li>
        </ul>

        <h4 id="whoshare">3. WHEN AND WITH WHOM DO WE SHARE YOUR PERSONAL INFORMATION?</h4>
        <InShort>We may share information in specific situations described in this section and/or with the following third parties.</InShort>
        <p>We may need to share your personal information in the following situations:</p>
        <ul className="square">
          <li>
            <strong>Business Transfers.</strong> We may share or transfer your information in connection with, or during
            negotiations of, any merger, sale of company assets, financing, or acquisition of all or a portion of our
            business to another company.
          </li>
          <li>
            <strong>Affiliates. </strong>We may share your information with our affiliates, in which case we will
            require those affiliates to honour this privacy notice. Affiliates include our parent company and any
            subsidiaries, joint venture partners, or other companies that we control or that are under common control
            with us.
          </li>
        </ul>

        <h4 id="cookies">4. DO WE USE COOKIES AND OTHER TRACKING TECHNOLOGIES?</h4>
        <InShort>We may use cookies and other tracking technologies to collect and store your information.</InShort>
        <p>
          We may use cookies and similar tracking technologies (like web beacons and pixels) to access or store
          information. Specific information about how we use such technologies and how you can refuse certain cookies
          is set out in our Cookie Notice.
        </p>

        <h4 id="inforetain">5. HOW LONG DO WE KEEP YOUR INFORMATION?</h4>
        <InShort>
          We keep your information for as long as necessary to fulfil the purposes outlined in this privacy notice
          unless otherwise required by law.
        </InShort>
        <p>
          We will only keep your personal information for as long as it is necessary for the purposes set out in this
          privacy notice, unless a longer retention period is required or permitted by law (such as tax, accounting, or
          other legal requirements). When we have no ongoing legitimate business need to process your personal
          information, we will either delete or anonymise such information, or, if this is not possible (for example,
          because your personal information has been stored in backup archives), then we will securely store your
          personal information and isolate it from any further processing until deletion is possible.
        </p>

        <h4 id="infosafe">6. HOW DO WE KEEP YOUR INFORMATION SAFE?</h4>
        <InShort>We aim to protect your personal information through a system of organisational and technical security measures.</InShort>
        <p>
          We have implemented appropriate and reasonable technical and organisational security measures designed to
          protect the security of any personal information we process. However, despite our safeguards and efforts to
          secure your information, no electronic transmission over the internet or information storage technology can be
          guaranteed to be 100% secure, so we cannot promise or guarantee that hackers, cybercriminals, or other
          unauthorised third parties will not be able to defeat our security and improperly collect, access, steal, or
          modify your information. Although we will do our best to protect your personal information, transmission of
          personal information to and from our Services is at your own risk. You should only access the Services within
          a secure environment.
        </p>

        <h4 id="infominors">7. DO WE COLLECT INFORMATION FROM MINORS?</h4>
        <InShort>We do not knowingly collect data from or market to children under 18 years of age.</InShort>
        <p>
          We do not knowingly solicit data from or market to children under 18 years of age. By using the Services, you
          represent that you are at least 18 or that you are the parent or guardian of such a minor and consent to such
          minor dependent’s use of the Services. If we learn that personal information from users less than 18 years of
          age has been collected, we will deactivate the account and take reasonable measures to promptly delete such
          data from our records. If you become aware of any data we may have collected from children under age 18,
          please contact us at Businessdevelopment@dehu.in.
        </p>

        <h4 id="privacyrights">8. WHAT ARE YOUR PRIVACY RIGHTS?</h4>
        <InShort>You may review, change, or terminate your account at any time.</InShort>
        <p>
          If you are located in the EEA or UK and you believe we are unlawfully processing your personal information,
          you also have the right to complain to your{' '}
          <a href="https://ec.europa.eu/newsroom/article29/items/612080/en" target="_blank" rel="noopener noreferrer">Member State data protection authority</a> or{' '}
          <a href="https://ec.europa.eu/newsroom/article29/items/612080/en" target="_blank" rel="noopener noreferrer">UK data protection authority.</a> If
          you are located in Switzerland, you may contact the{' '}
          <a href="https://www.edoeb.admin.ch/en" target="_blank" rel="noopener noreferrer">Federal Data Protection and Information Commissioner.</a>
        </p>
        <p>
          <strong>Withdrawing your consent:</strong> If we are relying on your consent to process your personal
          information, which may be express and/or implied consent depending on the applicable law, you have the right
          to withdraw your consent at any time. You can withdraw your consent at any time by contacting us using the
          contact details provided in the section <a href="#contact">‘HOW CAN YOU CONTACT US ABOUT THIS NOTICE?’</a>{' '}
          below. However, please note that this will not affect the lawfulness of the processing before its withdrawal
          nor, when applicable law allows, will it affect the processing of your personal information conducted in
          reliance on lawful processing grounds other than consent.
        </p>
        <p>
          <strong>Opting out of marketing and promotional communications: </strong>You can unsubscribe from our
          marketing and promotional communications at any time by clicking on the unsubscribe link in the emails that we
          send, or by contacting us using the details provided in the section{' '}
          <a href="#contact">‘HOW CAN YOU CONTACT US ABOUT THIS NOTICE?</a>’ below. You will then be removed from the
          marketing lists. However, we may still communicate with you — for example, to send you service-related
          messages that are necessary for the administration and use of your account, to respond to service requests,
          or for other non-marketing purposes.
        </p>
        <p>
          <strong>Cookies and similar technologies:</strong> Most web browsers are set to accept cookies by default. If
          you prefer, you can usually choose to set your browser to remove cookies and to reject cookies. If you choose
          to remove cookies or reject cookies, this could affect certain features or services of our Services. You may
          also <a href="http://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">opt out of interest-based advertising by advertisers</a>{' '}
          on our Services. If you have questions or comments about your privacy rights, you may email us at
          info@tenaroglobal.com
        </p>

        <h4 id="DNT">9. CONTROLS FOR DO-NOT-TRACK FEATURES</h4>
        <p>
          Most web browsers and some mobile operating systems and mobile applications include a Do-Not-Track (‘DNT’)
          feature or setting you can activate to signal your privacy preference not to have data about your online
          browsing activities monitored and collected. At this stage, no uniform technology standard for recognising and
          implementing DNT signals has been finalised. As such, we do not currently respond to DNT browser signals or any
          other mechanism that automatically communicates your choice not to be tracked online. If a standard for online
          tracking is adopted that we must follow in the future, we will inform you about that practice in a revised
          version of this privacy notice.
        </p>

        <h4 id="caresidents">10. DO CALIFORNIA RESIDENTS HAVE SPECIFIC PRIVACY RIGHTS?</h4>
        <InShort>Yes, if you are a resident of California, you are granted specific rights regarding access to your personal information.</InShort>
        <p>
          California Civil Code Section 1798.83, also known as the ‘Shine the Light’ law, permits our users who are
          California residents to request and obtain from us, once a year and free of charge, information about
          categories of personal information (if any) we disclosed to third parties for direct marketing purposes and
          the names and addresses of all third parties with which we shared personal information in the immediately
          preceding calendar year. If you are a California resident and would like to make such a request, please submit
          your request in writing to us using the contact information provided below. If you are under 18 years of age,
          reside in California, and have a registered account with the Services, you have the right to request removal of
          unwanted data that you publicly post on the Services. To request removal of such data, please contact us using
          the contact information provided below and include the email address associated with your account and a
          statement that you reside in California. We will make sure the data is not publicly displayed on the Services,
          but please be aware that the data may not be completely or comprehensively removed from all our systems (e.g.
          backups, etc.).
        </p>

        <h4 id="policyupdates">11. DO WE MAKE UPDATES TO THIS NOTICE?</h4>
        <InShort>Yes, we will update this notice as necessary to stay compliant with relevant laws.</InShort>
        <p>
          We may update this privacy notice from time to time. The updated version will be indicated by an updated
          ‘Revised’ date and the updated version will be effective as soon as it is accessible. If we make material
          changes to this privacy notice, we may notify you either by prominently posting a notice of such changes or by
          directly sending you a notification. We encourage you to review this privacy notice frequently to be informed
          of how we are protecting your information.
        </p>

        <h4 id="contact">12. HOW CAN YOU CONTACT US ABOUT THIS NOTICE?</h4>
        <p>
          If you have questions or comments about this notice, you may email us at Businessdevelopment@dehu.in or write
          to us at: Tenaro Global EPC Private Limited, Gera’s Imperium Gateway, C Tower, C-346, Nashik Phata Metro, behind
          Bhosari Metro Station, Bhosari, Pune, Maharashtra 411034, India.
        </p>

        <h4 id="request">13. HOW CAN YOU REVIEW, UPDATE, OR DELETE THE DATA WE COLLECT FROM YOU?</h4>
        <p>
          Based on the applicable laws of your country, you may have the right to request access to the personal
          information we collect from you, change that information, or delete it. To request to review, update, or
          delete your personal information, please fill out and submit a{' '}
          <a href="https://app.termly.io/dsar/3e618697-7ad2-42d8-b51a-56135a8e550d" target="_blank" rel="noopener noreferrer">data subject access request.</a>
        </p>
      </div>
    </section>
    </>
  );
}
