import { Eye, Image, Info, Newspaper, Star } from "lucide-react";
import { useForm } from "@inertiajs/react";

import {
    AdminFormHeader,
    ImagePicker,
    InfoLine,
    Panel,
    SelectField,
    SideCard,
    SubmitActions,
    TextField,
    ToggleField,
    formatDateTime,
} from "./FormKit";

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
        image: null,
        is_published: Boolean(actualite?.is_published),
        is_featured: Boolean(actualite?.is_featured),
        ...(editing ? { _method: "PUT", remove_image: false } : {}),
    });

    const { data, setData, post, processing, errors, progress } = form;

    const submit = (e) => {
        e.preventDefault();
        post(editing ? `/admin/actualites/${actualite.id}` : "/admin/actualites", {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    return (
        <div>
            <AdminFormHeader
                backHref="/admin/actualites"
                backLabel="Retour à la liste des actualités"
                section="Actualités"
                title={editing ? "Modifier l'actualité" : "Nouvelle actualité"}
                description={
                    editing
                        ? "Modifiez le contenu, l'image ou les options de publication."
                        : "Créez une nouvelle publication pour le site."
                }
            />

            <form onSubmit={submit}>
                <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                    <div className="space-y-6 xl:col-span-2">
                        <Panel
                            icon={Newspaper}
                            title="Contenu de l'actualité"
                            description={
                                editing ? "Modifiez les informations principales." : "Renseignez les informations principales."
                            }
                        >
                            <TextField form={form} name="title" label="Titre *" required placeholder="Titre de l'actualité" />
                            <SelectField form={form} name="category" label="Catégorie *" options={categories} required />
                            <TextField
                                form={form}
                                name="excerpt"
                                label="Résumé"
                                textarea
                                rows={3}
                                maxLength={500}
                                placeholder="Courte description..."
                            />
                            <TextField
                                form={form}
                                name="content"
                                label="Contenu *"
                                textarea
                                rows={12}
                                required
                                placeholder="Rédigez ici le contenu complet..."
                            />
                        </Panel>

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
                                onSelect={(file) => {
                                    setData("image", file);
                                    if (editing) {
                                        setData("remove_image", false);
                                    }
                                }}
                                onRemove={
                                    editing
                                        ? () => {
                                              setData("image", null);
                                              setData("remove_image", true);
                                          }
                                        : undefined
                                }
                                removed={data.remove_image}
                                error={errors.image}
                                progress={progress}
                            />
                        </Panel>
                    </div>

                    <div className="space-y-6">
                        <SideCard title="Publication">
                            <div className="space-y-4">
                                <ToggleField
                                    icon={Eye}
                                    title={editing ? "Publier l'actualité" : "Publier maintenant"}
                                    description="L'actualité sera visible sur le site public."
                                    checked={data.is_published}
                                    onChange={(value) => setData("is_published", value)}
                                />
                                <ToggleField
                                    icon={Star}
                                    title="Mettre en avant"
                                    description="Afficher cette actualité dans le Hero de l'accueil."
                                    checked={data.is_featured}
                                    onChange={(value) => setData("is_featured", value)}
                                />
                            </div>
                        </SideCard>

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

                        <SubmitActions processing={processing} editing={editing} cancelHref="/admin/actualites" />
                    </div>
                </div>
            </form>
        </div>
    );
}
