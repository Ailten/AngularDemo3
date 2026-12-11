import { Routes } from '@angular/router';
import { Home } from '../components/pages/home/home';
import { Exo1 } from '../components/pages/exo-1/exo-1';
import { Exo21 } from '../components/pages/exo-2-1/exo-2-1';
import { Exo22 } from '../components/pages/exo-2-2/exo-2-2';
import { Exo3 } from '../components/pages/exo-3/exo-3';
import { Exo41 } from '../components/pages/exo-4-1/exo-4-1';
import { Exo42 } from '../components/pages/exo-4-2/exo-4-2';
import { Exo43 } from '../components/pages/exo-4-3/exo-4-3';
import { Exo5 } from '../components/pages/exo-5/exo-5';
import { Exo6 } from '../components/pages/exo-6/exo-6';
import { Exo7 } from '../components/pages/exo-7/exo-7';
import { Exo8 } from '../components/pages/exo-8/exo-8';
import { Gambling } from '../components/pages/gambling/gambling';
import { Exo91 } from '../components/pages/exo-9-1/exo-9-1';
import { Exo92 } from '../components/pages/exo-9-2/exo-9-2';
import { isUserLogGuard } from '../components/guards/is-user-log-guard';
import { ExoWordle } from '../components/pages/exo-wordle/exo-wordle';
import { ExoObservable } from '../components/pages/exo-observable/exo-observable';
import { Pokedex } from '../components/pages/pokedex/pokedex';
import { PokemonIndexDetails } from '../components/pages/pokemon-index-details/pokemon-index-details';
import { PokemonIndexDetailsV2 } from '../components/pages/pokemon-index-details-v2/pokemon-index-details-v2';
import { getPokemonByIdResolver } from '../components/resolvers/get-pokemon-by-id-resolver';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: Home },
    {
        path: 'exercices',
        children: [
            { path: 'exo-1', component: Exo1 },
            { path: 'exo-2-1', component: Exo21 },
            { path: 'exo-2-2', component: Exo22 },
            { path: 'exo-3', component: Exo3 },
            { path: 'exo-4-1', component: Exo41 },
            { path: 'exo-4-2', component: Exo42 },
            { path: 'exo-4-3', component: Exo43 },
            { path: 'exo-5', component: Exo5 },
            { path: 'exo-6', component: Exo6 },
            { path: 'exo-7', component: Exo7 },
            { path: 'exo-8', component: Exo8 },
            { path: 'exo-9-1', component: Exo91 },
            { path: 'exo-9-2', component: Exo92 , canActivate: [isUserLogGuard]},
            { path: 'exo-wordle', component: ExoWordle },
            { path: 'exo-observable', component: ExoObservable },
            { path: 'exo-pokedex', component: Pokedex },
        ],
    },
    {
        path: 'pokemon',
        children: [
            { path: ':id', component: PokemonIndexDetails },  // route with parameter.  'http://localhost:4200/pokemon/1'
        ],
    },
    {
        path: 'pokemon-v2',
        children: [
            {    // route with parameter.  'http://localhost:4200/pokemon-v2/1'
                path: ':id', 
                component: PokemonIndexDetailsV2, 
                resolve: { pokemonDetails: getPokemonByIdResolver }  // use a resolver for this route (to load element).
            },
        ],
    },
    { path: 'gambling', component: Gambling },
];
