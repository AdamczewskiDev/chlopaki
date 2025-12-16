import { ContactFormFormspree } from '@/components/forms/ContactFormFormspree'
import { Phone, Mail, MapPin } from 'lucide-react'

export function ContactSection() {
  return (
    <section id="kontakt" className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-white">
          Skontaktuj się z nami
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Formularz */}
          <div>
            <ContactFormFormspree />
          </div>

          {/* Dane kontaktowe */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-white">
                Dane kontaktowe
              </h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-muted-foreground mb-1">Telefon</p>
                    <a
                      href="tel:501020522"
                      className="text-white hover:text-primary transition-colors text-lg"
                    >
                      501 020 522
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-muted-foreground mb-1">Email</p>
                    <a
                      href="mailto:office@astralconcert.pl"
                      className="text-white hover:text-primary transition-colors text-lg"
                    >
                      office@astralconcert.pl
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-muted-foreground mb-1">Adres</p>
                    <p className="text-white text-lg">
                      Al. Prymasa Tysiąclecia 62<br />
                      01-424 Warszawa
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
