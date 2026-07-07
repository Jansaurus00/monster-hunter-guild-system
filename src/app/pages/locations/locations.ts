import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-locations',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './locations.html',
  styleUrl: './locations.css',
})

export class Locations {
  locations = [
    {
      name: 'Ancient Forest',
      environment: 'Dense Forest',
      monsters: 'Rathalos, Anjanath, Yian Garuga, Nargacuga', 
      image: '/images/locations/ancientforest.webp',
      description: 'A vast forest filled with towering trees, complex terrain, and diverse wildlife. It serves as the hunting grounds for many Flying Wyverns.'
    },
    {
      name: 'Wildspire Waste',
      environment: 'Desert / Swamp',
      monsters: 'Black Diablos, Rathian', 
      image: '/images/locations/wildspirewaste.jpg',
      description: 'A harsh landscape of sandy dunes and muddy marshes where resilient monsters have adapted to survive.'
    },
    {
      name: 'Coral Highlands',
      environment: 'Coral Ecosystem',
      monsters: 'Namielle, Ebony Odogaron', 
      image: '/images/locations/coralhighlands.webp',
      description: 'An elevated region covered with coral-like formations that create one of the most unique ecosystems.'
    },
    {
      name: 'Rotten Vale',
      environment: 'Decaying Caverns',
      monsters: 'Acidic Glavenus, Vaal Hazak', 
      image: '/images/locations/rottenvale.webp',
      description: 'A dangerous valley formed from the remains of countless monsters, filled with toxic effluvium and powerful predators.'
    },
    {
      name: 'Elder`s Recess',
      environment: 'Volcanic Region',
      monsters: 'Seething Bazelgeuse, Agnaktor, Brachydios, Nergigante', 
      image: '/images/locations/eldersrecess.webp',
      description: 'A volcanic area overflowing with minerals, magma, and bioenergy, attracting some of the most strongest monsters in the Guild records.'
    },
    {
      name: 'Hoarfrost Reach',
      environment: 'Frozen Tundra',
      monsters: 'Gammoth, Lunagaron, Furious Rajang, Velkhana', 
      image: '/images/locations/hoarfrostreach.webp',
      description: 'A frozen wildernes covered in snow and ice where only the thoughest monsters can survive.'
    },
    {
      name: 'Guiding Lands',
      environment: 'Multi-Biome System',
      monsters: 'Zinogre, Rajang, Ruiner Nergigante, Velkhana, Namielle', 
      image: '/images/locations/guidinglands.jpg',
      description: 'A mysterious region where multiple ecosystems converge into one expansive landscape. The Guiding Lands serve as the ultimate hunting ground, home to powerful monsters and ever-changing environments.'
    },
    {
      name: 'Secluded Valley',
      environment: 'Multi-Biome System',
      monsters: 'Safi` Jiva, Alatreon', 
      image: '/images/locations/secludedvalley.webp',
      description: 'A hidden and mysterious valley located near the Guiding Lands that consists of three levels where the lowest level contains bioenergy accumalated in immense quantities. This secluded area serves as the domain Safi`jiva, making it one of the most dangerous expedition sites discovered.'
    }
  ]
}
