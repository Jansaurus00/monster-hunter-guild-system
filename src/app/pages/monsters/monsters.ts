import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-monsters',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './monsters.html',
  styleUrl: './monsters.css',
})

export class Monsters {

  monsters = [
    {
      name: 'Rathalos',
      species: 'Flying Wyvern',
      threat: 'High',
      habitat: 'Ancient Forest, Volcanic Regions',
      description: 'The King of the Skies, known for its aerial dominance and powerful fire attacks.',
      image: '/images/monsters/rathalos.webp'
    },
    {
      name: 'Rathian',
      species: 'Flying Wyvern',
      threat: 'High',
      habitat: 'Forests, Grasslands',
      description: 'Queen of the Land, she defends her territory using poisonous tail strikes and fiery breath.',
      image: '/images/monsters/rathian.png'
    },
    {
      name: 'Beotodus',
      species: 'Piscine Wyvern',
      threat: 'Moderate',
      habitat: 'Hoarfrost Reach',
      description: 'A fish-like wyvern that swims through snow like water, ambushing suspecting hunters.',
      image: '/images/monsters/beotudos.png'
    },
    {
      name: 'Agnaktor',
      species: 'Leviathan',
      threat: 'High',
      habitat: 'Volcanic Regions',
      description: 'A lava-dwelling leviathan that hardens its molten armor and fires powerful heat beams at intruders.',
      image: '/images/monsters/agnaktor.webp'
    },
    {
      name: 'Viper Tobi-Kadachi',
      species: 'Fanged Wyvern',
      threat: 'High',
      habitat: 'Hoarfrost Reach',
      description: 'A venomous predator that combines poisonous fangs with swift aerial glides',
      image: '/images/monsters/viptobikadachi.webp'
    },
    {
      name: 'Anjanath',
      species: 'Brute Wyvern',
      threat: 'Moderate',
      habitat: 'Ancient Forest',
      description: 'A fierce predator with immense strength that breathes fire and relentlessly chases its prey.',
      image: '/images/monsters/anjanath.webp'
    },
    {
      name: 'Nargacuga',
      species: 'Flying Wyvern',
      threat: 'High',
      habitat: 'Ancient Forest',
      description: 'A swift nocturnal predator that uses stealth, agility, and razor-sharp tail spkies to ambush unsuspecting hunters.',
      image: '/images/monsters/nargacuga.webp'
    },
    {
      name: 'Ebony Odogaron',
      species: 'Fanged Wyvern',
      threat: 'High',
      habitat: 'Rotten Vale, Coral Highlands',
      description: 'A swift predator infused with Dragon Element, capable of unleashing rapid attacks and dragon-infused bites.',
      image: '/images/monsters/ebonyodogaron.webp'
    },
    {
      name: 'Brachydios',
      species: 'Brute Wyvern',
      threat: 'High',
      habitat: 'Volcanic Regions',
      description: 'Covers its fists with explosive slime, creating devastating explosions during combat.',
      image: '/images/monsters/brachydios.webp'
    },
    {
      name: 'Black Diablos',
      species: 'Flying Wyvern',
      threat: 'Extreme',
      habitat: 'Wildspire Waste',
      description: 'A highly aggressive female Diablos in mating season that relentlessly charges intruders with its massive horns.',
      image: '/images/monsters/blackdiablos.png'
    },
    {
      name: 'Garangolm',
      species: 'Fanged Beast',
      threat: 'High',
      habitat: 'Forests, Swamps',
      description: 'A colossal beast capable of controlling earth and molten lava, delivering crushing elemental punches.',
      image: '/images/monsters/garangolm.webp'
    },
    {
      name: 'Yian Garuga',
      species: 'Bird Wyvern',
      threat: 'High',
      habitat: 'Ancient Forest',
      description: 'A fierce and unpredictable Bird Wyvern that combines powerful fireballs, poisonous tail attacks, and deafening roars.',
      image: '/images/monsters/yiangaruga.png'
    },
    {
      name: 'Gravios',
      species: 'Flying Wyvern',
      threat: 'High',
      habitat: 'Volcanic Regions',
      description: 'A heavily armored Wyvern with rock-like scales that can withstand powerful attacks. It uses devastating heat beams, explosive gas, and powerful body slams to defeat enemies',
      image: '/images/monsters/gravios.webp'
    },
    {
      name: 'Acidic Glavenus',
      species: 'Brute Wyvern',
      threat: 'High',
      habitat: 'Rotten Vale',
      description: 'A subspecies of Glavenus that coats its tail with corrosive acid, allowing it to slice through armor with deadly precision.',
      image: '/images/monsters/acidic glavenus.png'
    },
    {
      name: 'Lunagaron',
      species: 'Fanged Wyvern',
      threat: 'High',
      habitat: 'Snowy Regions, Citadel',
      description: 'A swift ice-wielding Fanged Wyvern that enters a bipedal stance, enhancing its speed, agility, and freezing attacks.',
      image: '/images/monsters/lunagaron.png'
    },
    {
      name: 'Gammoth',
      species: 'Fanged Beast',
      threat: 'High',
      habitat: 'Arctic Ridge',
      description: 'A massive elephant-like Fanged Beast that uses its immense strength, size, thick hide, and icy trunk to overwhelm its enemies.',
      image: '/images/monsters/gammoth.webp'
    },
    {
      name: 'Seething Bazelgeuse',
      species: 'Flying Wyvern',
      threat: 'Extreme',
      habitat: 'Elder`s Recess',
      description: 'A highly volatile Bazelgeuse varaint that sactters explosive scales capable of causing devastating chain explosions.',
      image: '/images/monsters/seethingbazel.webp'
    },
    {
      name: 'Furious Rajang',
      species: 'Fanged Beast',
      threat: 'Extreme',
      habitat: 'Hoarfrost Reach',
      description: 'A permanently enraged Rajang that unleashes overwhelming thunder-powered attacks with unmatched speed and destructive force.',
      image: '/images/monsters/furious rajang.png'
    },
    {
      name: 'Nakarkos',
      species: 'Elder Dragon',
      threat: 'Disastrous',
      habitat: 'Wyvern`s End',
      description: 'A mysterious Elder Dragon that conceals its true body beneath the bones of fallen monsters. it attacks using enourmous tentacles, corrosive mucus, powerful beams, and dragon energy, making it one most dangerous discovered monster.',
      image: '/images/monsters/nakarkos.webp'
    },
    {
      name: 'Vaal Hazak',
      species: 'Elder Dragon',
      threat: 'Disastrous',
      habitat: 'Rotten Vale',
      description: 'An eerie Elder Dragon that cloaks itself in decaying flesh and spreads deadly effluvium throughout its territory',
      image: '/images/monsters/vaalhazak.png'
    },
    {
      name: 'Namielle',
      species: 'Elder Dragon',
      threat: 'Disastrous',
      habitat: 'Coral Highlands, Deep Sea',
      description: 'A mysterious Elder Dragon that manipulates water and electricity to overwhelm opponents with elemental attacks.',
      image: '/images/monsters/namielle.webp'
    },
    {
      name: 'Velkhana',
      species: 'Hoarfrost Reach',
      threat: 'Disastrous',
      habitat: 'Hoarfrost Reach, Elders Reccess',
      description: 'A majestic Elder Dragon that controls ice, creating frozen weapons and blizzards across the battlefield.',
      image: '/images/monsters/velkhana.png'
    },
    {
      name: 'Ruiner Nergigante',
      species: 'Elder Dragon',
      threat: 'Disastrous',
      habitat: 'Guiding Lands, Hoarfrost Reach',
      description: 'A battle-hardened variant of Nergigante whose hardened metallic spikes regenerate rapidly, making it one of the most formidable Elder Dragons.',
      image: '/images/monsters/ruinernergigante.png'
    },
    {
      name: 'Alatreon',
      species: 'Elder Dragon (Black Dragon)',
      threat: 'Calamity',
      habitat: 'Sacred Secluded Areas',
      description: 'A legendary Elder Dragon capable of controlling multiple elements, making one of the most dangerous monsters ever encountered by the Guild.',
      image: '/images/monsters/alatreon.webp'
    },
  ];
}
