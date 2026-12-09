import { Image, Info, Newspaper } from "lucide-react";
import { useForm } from "@inertiajs/react";

import {
    AdminFormLayout,
    ImagePicker,
    InfoLine,
    Panel,
    PublicationCard,
    SelectField,
    SideCard,
    TextField,
    formatDateTime,
    submitWithFiles,
} from "./FormKit";
import EnglishVersion, { initialTranslations } from "./EnglishVersion";

const ENGLISH_FIELDS = [
    { name: "title", label: "Titre" },
    { name: "excerpt", label: "Résumé", textarea: true, rows: 3 },
    { name: "content", label: "Contenu", textarea: true, rows: 10 },
];

/**
 * Formulaire d'actualité, commun à la création et à la modification.
 * Sans "actualite" : création. Avec : modification (préremplie).
 */
export default function ActualiteForm({ actualite = null, categories = [] }) {
    const editing = Boolean(actualite);

    const form = useForm({
        title: actualite?.title ?? "",
        category: actualite?.category ?? categories[0] ?? "Actualité",
        excerpt: actualite?.excerpt ?? "",
        content: actualite?.content ?? "",
        translations: initialTranslations(actualite, ENGLISH_FIELDS),
        image: null,
        is_published: Boolean(actualite?.is_published),
        is_featured: Boolean(actualite?.is_featured),
        ...(editing ? { _method: "PUT", remove_image: false } : {}),
    });

    const selectImage = (file) => {
        form.setData("image", file);
        if (editing) {
            form.setData("remove_image", false);
        }
    };

    const removeImage = () => {
        form.setData("image", null);
        form.setData("remove_image", true);
    };

    return (
        <AdminFormLayout
            header={{
                backLabel: "Retour à la liste des actualités",
                section: "Actualités",
                title: editing ? "Modifier l'actualité" : "Nouvelle actualité",
                description: editing
                    ? "Modifiez le contenu, l'image ou les options de publication."
                    : "Créez une nouvelle publication pour le site.",
            }}
            onSubmit={submitWithFiles(form, "/admin/actualites", actualite?.id)}
            processing={form.processing}
            editing={editing}
            cancelHref="/admin/actualites"
            main={
                <>
                    <Panel
                        icon={Newspaper}
                        title="Contenu de l'actualité"
                        description={editing ? "Modifiez les informations principales." : "Renseignez les informations principales."}
                    >
                        <TextField form={form} name="title" label="Titre *" required placeholder="Titre de l'actualité" />
                        <SelectField form={form} name="category" label="Catégorie *" options={categories} required />
                        <TextField form={form} name="excerpt" label="Résumé" textarea rows={3} maxLength={500} placeholder="Courte description..." />
                        <TextField form={form} name="content" label="Contenu *" textarea rows={12} required placeholder="Rédigez ici le contenu complet..." />
                    </Panel>

                    <EnglishVersion form={form} fields={ENGLISH_FIELDS} />

                    <Panel
                        icon={Image}
                        title="Image principale"
                        description={
                            editing
                                ? "Vous pouvez conserver, remplacer ou supprimer l'image actuelle."
                                : "Cette image sera utilisée sur le site public."
                        }
                    >
                        <ImagePicker
                            initialUrl={actualite?.image ? `/storage/${actualite.image}` : null}
                            alt="Aperçu de l'actualité"
                            onSelect={selectImage}
                            onRemove={editing ? removeImage : undefined}
                            removed={form.data.remove_image}
                            error={form.errors.image}
                            progress={form.progress}
                        />
                    </Panel>
                </>
            }
            side={
                <>
                    <PublicationCard
                        form={form}
                        publishTitle={editing ? "Publier l'actualité" : "Publier maintenant"}
                        publishText="L'actualité sera visible sur le site public."
                        featuredText="Afficher cette actualité dans le Hero de l'accueil."
                    />
                    {editing && (
                        <SideCard title="Informations" icon={Info}>
                            <InfoLine label="Identifiant" value={`#${actualite.id}`} />
                            <InfoLine label="Slug" value={actualite.slug} />
                            <InfoLine label="Créée le" value={formatDateTime(actualite.created_at)} />
                            <InfoLine label="Dernière modification" value={formatDateTime(actualite.updated_at)} />
                            {actualite.published_at && (
                                <InfoLine label="Publiée le" value={formatDateTime(actualite.published_at)} />
                            )}
                        </SideCard>
                    )}
                </>
            }
        />
    );
}
