import { useParams } from 'react-router-dom';
import records from '../src/data/vets.json';
import type { Vet } from '../src/types/vet';
import { buildCityPages } from '../src/utils/cityPageData';
import DistrictVets from '../src/pages/DistrictVets';
import CityVets from '../src/pages/CityVets';

const pages = buildCityPages(records as Vet[]);

export default function CityVetsFixture() {
    return <CityVets data={pages.get(useParams().city?.toLowerCase() ?? '')} />;
}

export function DistrictVetsFixture() {
    return <DistrictVets data={pages.get(useParams().city?.toLowerCase() ?? '')} />;
}
