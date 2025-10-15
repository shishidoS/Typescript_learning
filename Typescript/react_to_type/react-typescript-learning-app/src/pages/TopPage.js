import Title from '../components/Title';
import Selector from '../components/Selector';
import Results from '../components/Results';
const TopPage = (props) =>{
    return(
        <div>
            <Title />
            <Selector countryName={props.countryName} setCountry={props.setCountry} getCountryData={props.getCountryData} countriesJson={props.countriesJson} />
            <Results countryData={props.countryData} />
        </div>
    );
}

export default TopPage;