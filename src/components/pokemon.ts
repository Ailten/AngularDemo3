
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
    stats: PokemonStats[], // TODO: specify.
    types: PokemonTypes[]  // TODO: specify.
}

// model for an object sprites (can contains many sprites url).
interface PokemonSprite{
    front_default: string
}

// model for pokemon stat.
interface PokemonStats{
    base_stat: number,
    effort: number,
    stat: PokemonStat
}
interface PokemonStat{
    name: string,
    //url: string
}

// model for pokemon type.
interface PokemonTypes{
    slot: number,
    type: PokemonType
}
interface PokemonType{
    name: string,
    url: string,
    details?: PokemonTypeDetails
}
// ex : https://pokeapi.co/api/v2/type/12/
interface PokemonTypeDetails{
    id: number,
    name: string,
    sprites: PokemonTypeSprite
}
interface PokemonTypeSprite{
    "generation-iii": PokemonTypeSpriteGenIII
}
interface PokemonTypeSpriteGenIII{
    emerald: PokemonTypeSpriteGenUrl
}
interface PokemonTypeSpriteGenUrl{
    name_icon: string
}

