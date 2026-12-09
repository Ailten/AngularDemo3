
interface Word{
  name: string
}

interface WordLine{
    name: string,
    chars: CharWordColor[]
}

interface CharWordColor{
    char: string,
    color: 'orange'|'green'|'white'
}