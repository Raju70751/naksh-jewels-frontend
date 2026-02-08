import { v4 as uuidv4 } from 'uuid'

export interface Product {
    id: string
    name: string
    price: number
    image: string
}

export const products: Product[] = [
    {
        "id": uuidv4(),
        "name": "Gold Ring",
        "price": 12999,
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmnrlppF8dgCbvsvkvWWK5XZZg3JJ8pAlf6znlgbZ0wBAaGLRfnzjea8KdZM_jsbaO5wlqSA&s"
    },
    {
        "id": uuidv4(),
        "name": "Diamond Necklace",
        "price": 45999,
        "image": "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRyylhiEa0mABFfzz3D-cuGI2H3go35L0QCBES3w4C7pbfyVojM-1NQbR9GHEmEESE7jUaxDmcBQqnKWwOiKI3kcDPynxjikcjiI_7wxmsnbb5BU9qAGN26"
    },
    {
        "id": uuidv4(),
        "name": "Silver Bracelet",
        "price": 8999,
        "image": "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRlQOLMJ3d9AcvuqtDGogezn0MJ8w3GgA2Jys9pq0mHdfHYgNyEsWZxk3Z1dJd7J5gLOG5zHHAPjLOxkGyr-DFm-06ZWOulA7T1V8CZ1yqpuhdOO2Lra0qy4g"
    },
    {
        "id": uuidv4(),
        "name": "Platinum Engagement Ring",
        "price": 69999,
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNyD7byzrdHnjWlyXPOAr1019sPeJRkIPfzjcm3r5Q-FRO2uuVBLQPEFc&s"
    },
    {
        "id": uuidv4(),
        "name": "Gold Bangles Set",
        "price": 38999,
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVmP8SGvf6324kafLE6qE5Jkogy7wXIk1406Eg4St9KavhZK9QMH83JgQ&s"
    },
    {
        "id": uuidv4(),
        "name": "Pearl Drop Earrings",
        "price": 15999,
        "image": "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQ0-16N3ZRxM93JYT6QXkWP41lEu5Pdqjx6Kn3Dh-tDj00bM8_TEi1_4bvgV_yAKUgwWVobNeZWliGfHzT9ocyoAwmmxWveLoIYVNgKKbPgddT3alQbTEAy"
    },
    {
        "id": uuidv4(),
        "name": "Rose Gold Pendant",
        "price": 19999,
        "image": "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQfz_s9tCwbQTpt3g_Y8gi9aEH2v4u_cW08vV29d4-cx64StkmoikVaXMvqDdKqxs68-i10N0hkoqp3hLV0Hgm0FioxY72nyhdZF-0gDNKTa2U5S7GPNyooYg"
    },
    {
        "id": uuidv4(),
        "name": "Emerald Stone Ring",
        "price": 24999,
        "image": "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRjbDUDwMdFm46_BQDuYh5KP-h1MMPpVjho-JxUfx4eOGGHKhvMQfWYHNoXkhDQ2lmTr8UVRHeiDuvlQm9zPR4M6UM7C7drUcMonmmVZZSw8rnasmZv0JwXM6J0"
    },
    {
        "id": uuidv4(),
        "name": "Diamond Stud Earrings",
        "price": 32999,
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQa5w8gTCSdm8iMbAOTx1o8Pa-dXH7KPPvoCB3lcgDQF0Stka6_QkrpYZo&s"
    },
    {
        "id": uuidv4(),
        "name": "Silver Anklet Pair",
        "price": 5999,
        "image": "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRl40PAroRsU95dHX_q4Cs0usSZXL0am0MVuhOFCOXLfLj7MKl0HzyuloxOB7n7XueX0v2QanIw6b9SG0hpSvqJFCD-3mvqs0nBZtJ5zzUQ"
    }
]
