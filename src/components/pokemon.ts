
// model for a page containing many pokemon.
// ex : https://pokeapi.co/api/v2/pokemon/
interface PokemonsPage{
    count: number,
    next: string | null,  // url next page.
    previous: string | null,  // url previous page.
    results: PokemonNameUrl[]
}

// model for a pokemon (only name, and url for details of it).
interface PokemonNameUrl{
    name: string,
    url: string,
    details?: PokemonDetails
}

// model for detaild of a pokemon.
// ex: https://pokeapi.co/api/v2/pokemon/1/
interface PokemonDetails{
    id: number,
    name: string,
    sprites: PokemonSprite,
    stats: any[], // TODO: specify.
    types: any[]  // TODO: specify.
}

// model for an object sprites (can contains many sprites url).
interface PokemonSprite{
    front_default: string
}

