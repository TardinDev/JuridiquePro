import { Link } from "react-router-dom"
import { Badge } from "@/components/ui/badge"
import { useSEO, pageSEO } from "@/hooks/useSEO"
import { COMPANY, LOCATIONS } from "@/lib/constants"

export default function CGU() {
  useSEO(pageSEO("/cgu"))

  return (
    <>
      <section className="relative overflow-hidden pt-32 pb-20">
        <div className="absolute inset-0 mesh-gradient opacity-60" />
        <div className="noise absolute inset-0" />
        <div className="container-custom relative z-10 text-center">
          <Badge variant="secondary" className="mb-6 border-border bg-card text-muted-foreground">
            Informations légales
          </Badge>
          <h1 className="mx-auto max-w-3xl font-heading text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            Conditions générales d'utilisation
          </h1>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      <section className="section-padding bg-background">
        <div className="container-custom mx-auto max-w-3xl">
          <div className="prose prose-gray max-w-none space-y-8 text-muted-foreground [&_h2]:text-foreground [&_h2]:font-heading [&_h2]:text-xl [&_h2]:font-bold [&_h2]:mt-10 [&_h2]:mb-4 [&_strong]:text-foreground [&_a]:text-royal [&_a:hover]:underline">

            <h2>1. Objet</h2>
            <p>
              Les présentes conditions générales d'utilisation (CGU) encadrent l'accès au site{" "}
              <strong>projuridique.com</strong> et son utilisation. Le site est édité par{" "}
              <strong>{COMPANY.fullName}</strong>, entreprise individuelle immatriculée sous le
              SIREN {COMPANY.siren}, dont le siège est situé {LOCATIONS[0].address},{" "}
              {LOCATIONS[0].postalCode}. En naviguant sur le site, vous acceptez les présentes CGU.
            </p>
            <p>
              Les prestations juridiques (création d'entreprise, formalités, domiciliation,
              comptabilité) font l'objet d'un devis ou d'une lettre de mission distincts, qui
              priment sur les présentes CGU.
            </p>

            <h2>2. Accès au site</h2>
            <p>
              Le site est accessible gratuitement à tout utilisateur disposant d'un accès à Internet.
              Les frais de connexion restent à la charge de l'utilisateur. L'éditeur peut suspendre
              ou interrompre l'accès au site, notamment pour des opérations de maintenance, sans
              que sa responsabilité puisse être engagée.
            </p>

            <h2>3. Nature des informations publiées</h2>
            <p>
              Les contenus du site (pages de services, articles de blog, foire aux questions) ont une
              vocation d'information générale. Ils ne constituent pas une consultation juridique
              personnalisée. Pour toute situation particulière, contactez-nous afin d'obtenir un
              conseil adapté.
            </p>
            <p>
              L'assistant conversationnel du site fournit des réponses automatiques générées par
              intelligence artificielle. Ces réponses peuvent être incomplètes ou inexactes et ne
              remplacent pas l'avis d'un professionnel.
            </p>

            <h2>4. Compte utilisateur et témoignages</h2>
            <p>
              La création d'un compte permet de publier un témoignage. L'utilisateur s'engage à
              fournir des informations exactes, à garder son mot de passe confidentiel et à ne
              publier que des contenus licites, sincères et respectueux. Les témoignages sont
              modérés avant publication : l'éditeur peut refuser ou retirer tout contenu contraire
              aux présentes CGU ou à la loi.
            </p>
            <p>
              L'utilisateur peut demander la suppression de son compte et de ses contenus à tout
              moment en écrivant à <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.
            </p>

            <h2>5. Formulaires de contact</h2>
            <p>
              Les informations transmises via les formulaires sont utilisées uniquement pour
              répondre à votre demande. Leur traitement est décrit dans notre{" "}
              <Link to="/politique-de-confidentialite">politique de confidentialité</Link>.
            </p>

            <h2>6. Propriété intellectuelle</h2>
            <p>
              Les textes, images, logos et éléments graphiques du site sont protégés par le droit
              de la propriété intellectuelle. Toute reproduction ou réutilisation sans autorisation
              écrite préalable de l'éditeur est interdite.
            </p>

            <h2>7. Responsabilité</h2>
            <p>
              L'éditeur s'efforce de publier des informations exactes et à jour, sans pouvoir en
              garantir l'exhaustivité. Il ne saurait être tenu responsable d'un usage des
              informations du site ni du contenu des sites tiers vers lesquels pointent des liens.
            </p>

            <h2>8. Données personnelles</h2>
            <p>
              Le traitement de vos données personnelles est détaillé dans la{" "}
              <Link to="/politique-de-confidentialite">politique de confidentialité</Link>. Les
              informations sur l'éditeur et l'hébergeur figurent dans les{" "}
              <Link to="/mentions-legales">mentions légales</Link>.
            </p>

            <h2>9. Modification des CGU</h2>
            <p>
              L'éditeur peut modifier les présentes CGU à tout moment. La version applicable est
              celle publiée sur cette page au moment de votre visite.
            </p>

            <h2>10. Droit applicable</h2>
            <p>
              Les présentes CGU sont soumises au droit français. En cas de litige, et à défaut de
              résolution amiable, les tribunaux français sont seuls compétents.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
