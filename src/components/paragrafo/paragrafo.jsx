


const Paragrafo = ({color, caixa = 'uppercase', content}) =>{

    return(
        <div>
            <p style={{ color: color,
                textTransform: caixa}}>
                    {content}
            </p>
        </div>
    )
}

export default Paragrafo;