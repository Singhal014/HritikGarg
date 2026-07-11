import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      nav: {
        home: 'Home',
        journey: 'Journey',
        beyond: 'Beyond Borders',
        next: 'The Next Chapter',
        language: 'FR'
      },
      hero: {
        pretitle: 'Beyond Borders',
        title: "Hi, I'm",
        name: 'Hritik Garg',
        roles: ['Marketing Professional', 'Global Learner', 'Explorer'],
        copy: "I've always believed that growth begins outside comfort zones. From classrooms in India to international experiences across Europe, every destination has helped shape who I am today. This website isn't my resume. It's my story.",
        cta: 'Continue Journey'
      },
      journey: {
        pretitle: 'Chapter Two',
        title: 'Every chapter shaped the person I am today.',
        subtitle: 'A cinematic opening to chapter two, where curiosity, risk and quiet victories have led the story forward.',
        timeline: [
          {
            year: 'Beginning',
            title: 'A restlessness before the first chapter',
            copy: 'Long before I understood the word ambition, I was the kid who studied the stories behind every poster on the classroom wall.',
            detail: 'The challenge was not winning; it was understanding why I wanted to take the next step. That early restlessness became the quiet engine behind everything that followed.',
            image: 'beginning'
          },
          {
            year: 'School',
            title: 'A stage for curiosity',
            copy: 'School became less about grades and more about the way ideas moved through a room.',
            detail: 'I learned how to ask questions that landed on purpose, and how a small group could shape a bigger change. That sense of possibility led me to seek more than the familiar.',
            image: 'school'
          },
          {
            year: 'Leadership',
            title: 'Learning to listen first',
            copy: 'My first leadership moments were about responsibility, not authority.',
            detail: 'The real challenge was earning trust by listening harder than speaking. Each event taught me that leadership is a story you help others tell, and that empathy makes momentum feel inevitable.',
            image: 'leadership'
          },
          {
            year: 'College',
            title: 'Into a wider world',
            copy: 'College stretched the shape of my days and the range of my ambitions.',
            detail: 'Between late nights and conversations with people from different cities, I learned that uncertainty is the ground where a career begins. The questions you keep asking are the ones that lead you forward.',
            image: 'college'
          },
          {
            year: 'IMT Hyderabad',
            title: 'The first international turn',
            copy: 'IMT Hyderabad was the moment when ambition met structure.',
            detail: 'Here I discovered how business thinking could be creative, and how a global mindset was not a luxury but a necessity. It became the bridge from student curiosity to real-world possibility.',
            image: 'imt'
          },
          {
            year: 'Internships',
            title: 'Where learning met work',
            copy: 'The first internships taught me that good ideas must survive deadlines, feedback and real people.',
            detail: 'The challenge was translating what I wanted into what the team needed. That experience made my work feel less theoretical and more alive.',
            image: 'internships'
          },
          {
            year: 'International Projects',
            title: 'Lessons beyond one classroom',
            copy: 'Working across borders meant learning new rhythms, cultural codes and the patience to connect through distance.',
            detail: 'Each project reminded me that strategy is always personal, and that collaboration can be the most powerful form of learning.',
            image: 'international'
          },
          {
            year: 'France Exchange',
            title: 'NEOMA as a second classroom',
            copy: 'France was not just a campus; it was a space where culture and commerce spoke with equal weight.',
            detail: 'NEOMA taught me to see marketing as a conversation shaped by people, not numbers. The quiet growth there changed how I thought about every campaign after.',
            image: 'neoma'
          },
          {
            year: 'Marketing & Business',
            title: 'Turning insight into craft',
            copy: 'Marketing became my method for turning attention into meaning.',
            detail: 'The challenge was not only creating ideas, but making them feel human. I learned that memorable work lives in the space between business goals and stories people want to believe.',
            image: 'marketing'
          },
          {
            year: 'Professional Career',
            title: 'A story still unfolding',
            copy: 'My career today is the continuation of stages I chose, not a sudden arrival.',
            detail: 'Each chapter taught me to move with purpose, to learn from every team, and to trust that the next chapter will be richer because of the last.',
            image: 'professional'
          }
        ]
      },
      beyond: {
        title: 'The world became my classroom.',
        sections: [
          {
            location: 'Paris',
            title: 'A City of Light',
            copy: 'Paris taught me to appreciate architecture as storytelling, where every avenue is a lesson in elegance and rhythm.',
            image: 'paris'
          },
          {
            location: 'France',
            title: 'A Place of Renewal',
            copy: 'France became a chapter where every dialogue, every lecture and every idea carried new meaning.',
            image: 'neoma'
          },
          {
            location: 'Swiss Mountains',
            title: 'Perspective from the Peaks',
            copy: 'At altitude, I learned that the higher you climb, the wider your perspective can become.',
            image: 'snow'
          },
          {
            location: 'Northern Lights',
            title: 'Limitless Nights',
            copy: 'Some moments remind you how small you are... and how limitless life can become.',
            image: 'aurora'
          }
        ]
      },
      next: {
        title: 'The Journey Continues',
        achievements: 'Achievements are not trophies. They are proof of the courage to keep moving.',
        vision: 'My journey has never been about collecting destinations. It has always been about collecting perspectives. Every country taught me something. Every challenge made me stronger. And this is only the beginning.',
        contact: 'Reach out to continue the story.',
        resume: 'Download Resume',
        connect: {
          linkedin: 'LinkedIn',
          instagram: 'Instagram',
          email: 'Email'
        }
      },
      languages: {
        title: 'Languages',
        list: ['English', 'French', 'Hindi']
      },
      hobbies: {
        title: 'Hobbies',
        list: ['Travelling', 'Badminton', 'Fitness']
      }
    }
  },
  fr: {
    translation: {
      nav: {
        home: 'Accueil',
        journey: 'Voyage',
        beyond: 'Au-delà des frontières',
        next: 'Le prochain chapitre',
        language: 'EN'
      },
      hero: {
        pretitle: "Au-delà des frontières",
        title: "Bonjour, je suis",
        name: "Hritik Garg",
        roles: ["Professionnel du marketing", "Apprenant global", "Explorateur"],
        copy: "J'ai toujours cru que la croissance commence en dehors de la zone de confort. Des salles de classe en Inde aux expériences internationales à travers l'Europe, chaque destination a contribué à façonner qui je suis aujourd'hui. Ce site n'est pas mon CV. C'est mon histoire.",
        cta: "Continuer le voyage"
      },
      journey: {
        pretitle: 'Chapitre Deux',
        title: 'Chaque chapitre a façonné la personne que je suis aujourd’hui.',
        subtitle: 'Une ouverture cinématique au chapitre deux, où curiosité, risques et victoires silencieuses ont guidé l’histoire.',
        timeline: [
          {
            year: 'Début',
            title: 'Une agitation avant le premier chapitre',
            copy: 'Bien avant de comprendre le mot ambition, j’étais l’enfant qui lisait les histoires derrière chaque affiche dans la classe.',
            detail: 'Le défi n’était pas de gagner, mais de comprendre pourquoi je voulais franchir l’étape suivante. Cette agitation silencieuse est devenue le moteur de tout ce qui a suivi.',
            image: 'beginning'
          },
          {
            year: 'École',
            title: 'Une scène pour la curiosité',
            copy: 'L’école est vite devenue moins une question de notes que de la façon dont les idées circulent dans une salle.',
            detail: 'J’ai appris à poser des questions qui avaient du sens et comment un petit groupe pouvait provoquer un changement plus grand. Ce sentiment de possibilité m’a poussé à chercher autre chose que le familier.',
            image: 'school'
          },
          {
            year: 'Leadership',
            title: 'Apprendre à écouter d’abord',
            copy: 'Mes premiers moments de leadership parlaient de responsabilité, pas d’autorité.',
            detail: 'Le vrai défi était de gagner la confiance en écoutant davantage que je ne parlais. Chaque projet m’a appris que le leadership est une histoire que l’on aide les autres à raconter.',
            image: 'leadership'
          },
          {
            year: 'Collège',
            title: 'Vers un monde plus vaste',
            copy: 'Le collège a élargi la forme de mes journées et l’étendue de mes ambitions.',
            detail: 'Entre les nuits blanches et les conversations avec des personnes de villes différentes, j’ai compris que l’incertitude est le terrain où commence une carrière. Les questions que l’on continue de poser sont celles qui vous font avancer.',
            image: 'college'
          },
          {
            year: 'IMT Hyderabad',
            title: 'La première tournure internationale',
            copy: 'IMT Hyderabad fut le moment où l’ambition rencontrait la structure.',
            detail: 'J’ai découvert que la pensée business pouvait être créative et qu’une vision globale n’était pas un luxe mais une nécessité. Ce fut le pont entre la curiosité étudiante et la possibilité réelle.',
            image: 'imt'
          },
          {
            year: 'Stages',
            title: 'Là où l’apprentissage rejoint le travail',
            copy: 'Les premiers stages m’ont appris que les bonnes idées doivent survivre aux délais, aux retours et aux personnes réelles.',
            detail: 'Le défi consistait à transformer ce que je souhaitais en ce dont l’équipe avait besoin. Cette expérience a rendu mon travail moins théorique et plus vivant.',
            image: 'internships'
          },
          {
            year: 'Projets internationaux',
            title: 'Des leçons au-delà d’une seule salle de classe',
            copy: 'Travailler au-delà des frontières signifiait apprendre de nouveaux rythmes, codes culturels et la patience de se connecter à distance.',
            detail: 'Chaque projet rappelait que la stratégie est toujours personnelle et que la collaboration peut être la forme d’apprentissage la plus puissante.',
            image: 'international'
          },
          {
            year: 'Échange en France',
            title: 'NEOMA comme seconde salle de classe',
            copy: 'La France n’était pas seulement un campus ; c’était un espace où culture et commerce parlaient d’un même ton.',
            detail: 'NEOMA m’a appris à voir le marketing comme une conversation façonnée par les gens, pas par les chiffres. Cette croissance silencieuse a changé ma vision de chaque campagne après.',
            image: 'neoma'
          },
          {
            year: 'Marketing & Business',
            title: 'Transformer l’intuition en matière',
            copy: 'Le marketing est devenu ma méthode pour transformer l’attention en sens.',
            detail: 'Le défi n’était pas seulement de créer des idées, mais de les rendre humaines. J’ai appris que le travail mémorable vit dans l’espace entre objectifs business et histoires que les gens veulent croire.',
            image: 'marketing'
          },
          {
            year: 'Carrière professionnelle',
            title: 'Une histoire qui se poursuit',
            copy: 'Ma carrière d’aujourd’hui est la continuation d’étapes que j’ai choisies, pas un arrêt soudain.',
            detail: 'Chaque chapitre m’a appris à avancer avec intention, à apprendre de chaque équipe et à faire confiance au fait que le prochain chapitre sera plus riche grâce au précédent.',
            image: 'professional'
          }
        ]
      },
      beyond: {
        title: 'Le monde est devenu ma salle de classe.',
        sections: [
          {
            location: 'Paris',
            title: 'Une ville de lumière',
            copy: 'Paris m’a appris à voir l’architecture comme une narration, où chaque avenue devient une leçon de grâce et de rythme.',
            image: 'paris'
          },
          {
            location: 'France',
            title: 'Un lieu de renouveau',
            copy: 'La France est devenue un chapitre où chaque dialogue, chaque cours et chaque idée prenaient un sens nouveau.',
            image: 'neoma'
          },
          {
            location: 'Montagnes suisses',
            title: 'Perspective depuis les sommets',
            copy: 'En altitude, j’ai appris que plus vous montez, plus votre perspective peut s’élargir.',
            image: 'snow'
          },
          {
            location: 'Aurores boréales',
            title: 'Nuits sans limites',
            copy: 'Certains moments rappellent à quel point nous sommes petits... et à quel point la vie peut être infinie.',
            image: 'aurora'
          }
        ]
      },
      next: {
        title: 'Le voyage continue',
        achievements: 'Les réalisations ne sont pas des trophées. Elles prouvent le courage de continuer.',
        vision: 'Mon parcours n’a jamais consisté à collectionner des destinations. Il a toujours consisté à collectionner des perspectives. Chaque pays m’a appris quelque chose. Chaque défi m’a rendu plus fort. Et ce n’est que le début.',
        contact: 'Contactez-moi pour poursuivre l’histoire.',
        resume: 'Télécharger le CV',
        connect: {
          linkedin: 'LinkedIn',
          instagram: 'Instagram',
          email: 'Email'
        }
      },
      languages: {
        title: 'Langues',
        list: ['Anglais', 'Français', 'Hindi']
      },
      hobbies: {
        title: 'Loisirs',
        list: ['Voyager', 'Badminton', 'Fitness']
      }
    }
  }
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false
  }
});

export default i18n;
