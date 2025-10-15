
const Selector = (props) => {
    
    return (
        <div>
            <select onChange={(e)=>props.setCountry(e.target.value)}>
                <option>国を選択してくれい</option>
                {props.countriesJson.map((country,index) => (
                    <option key={index} value={country.Slug}>{country.Country}</option>
                ))}
            </select>
            <button onClick={props.getCountryData}>GetData</button>
        </div>
    );
};

export default Selector;