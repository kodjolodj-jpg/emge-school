import ActualiteForm from "../../../Components/admin/ActualiteForm";

export default function Edit({ actualite, categories = [] }) {
    return <ActualiteForm actualite={actualite} categories={categories} />;
}
