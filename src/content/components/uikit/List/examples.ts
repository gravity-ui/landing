export const listTypes = [
    'Basic',
    'Multiselect',
    'Multiline',
    'Dropdown',
    'Multi Users',
    'Single User',
    'Sortable',
    'Grouped',
] as const;

export type ListType = (typeof listTypes)[number];

export type ExampleItem = {name: string; detail?: string};

const languages = ['TypeScript', 'JavaScript', 'Python', 'Go', 'Rust', 'Kotlin'];
const people = ['Ada Lovelace', 'Alan Turing', 'Grace Hopper'];
const documents = [
    {name: 'Annual report', detail: 'Finance · PDF'},
    {name: 'Marketing plan', detail: 'Marketing · Document'},
    {name: 'Team sync', detail: 'Engineering · Notes'},
];

export function getExampleGroups(type: ListType): {name: string; items: ExampleItem[]}[] {
    if (type === 'Grouped') {
        return [
            {name: 'Recent', items: documents.slice(0, 2)},
            {name: 'Archive', items: documents.slice(2)},
        ];
    }
    if (type === 'Multiline') return [{name: 'Documents', items: documents}];
    if (type === 'Multi Users' || type === 'Single User') {
        return [{name: 'People', items: people.map((name) => ({name}))}];
    }
    return [{name: 'Languages', items: languages.map((name) => ({name}))}];
}
