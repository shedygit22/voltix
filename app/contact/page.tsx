import type { Metadata } from "next";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContactForm } from "@/components/contact-form";
import { JsonLd } from "@/components/json-ld";
import { Icon } from "@/components/icons";

export const metadata: Metadata = pageMetadata({
  title: "Contact Voltix",
  description:
    "Questions, corrections or partnership enquiries? Contact the Voltix editorial team by email or using the contact form.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", href: "/" },
            { name: "Contact", href: "/contact" },
          ]),
        ]}
      />
      <div className="container">
        <Breadcrumbs items={[{ name: "Contact", href: "/contact" }]} />
      </div>

      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Get in touch</p>
          <h1>Contact {site.name}</h1>
          <p className="lede">
            Questions about a guide, a spec you think we got wrong, or a partnership idea? Send us a message. We usually
            reply within a few business days.
          </p>
        </div>
      </section>

      <div className="container">
        <div className="contact-layout">
          <ContactForm />
          <aside className="contact-aside">
            <div className="contact-card card">
              <h2>Email us directly</h2>
              <p>
                <a href={`mailto:${site.email}`}>{site.email}</a>
                <br />
                The inbox is configurable in one place (<code>lib/site.ts</code>) for whoever runs the site.
              </p>
            </div>
            <div className="contact-card card">
              <h2>Partnerships &amp; collaborations</h2>
              <p>
                For brand collaborations, product submissions or affiliate enquiries, choose “Partnership or
                collaboration” in the form. We do not accept paid placement in editorial guides.
              </p>
            </div>
            <div className="contact-card card">
              <h2>Corrections</h2>
              <p>
                Spotted a wrong specification or a broken link? Tell us which page and what is wrong. Corrections take
                priority over everything else.
              </p>
            </div>
            <div className="contact-card card">
              <h2>Response time</h2>
              <p>
                <Icon name="clock" size={15} style={{ display: "inline", verticalAlign: "-2px", marginRight: 4 }} />
                Monday to Friday, usually within 2-3 business days.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
