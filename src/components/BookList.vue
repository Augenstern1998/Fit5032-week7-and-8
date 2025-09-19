<template>
  <div>
    <h1>Books with ISBN > 1000 (Ordered by ISBN DESC, Limited to 10)</h1>
    <div v-if="loading">Loading books...</div>
    <div v-else-if="books.length === 0">No books found with ISBN > 1000</div>
    <ul v-else>
      <li v-for="book in books" :key="book.id">
        {{ book.name }} - ISBN: {{ book.isbn }}
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { db } from '@/firebase/init.js'
import { collection, query, where, orderBy, limit, getDocs } from 'firebase/firestore'

const books = ref([])
const loading = ref(true)

const fetchBooks = async () => {
  try {
    // 先获取所有书籍来调试
    const allBooksQuery = query(collection(db, 'books'))
    const allBooksSnapshot = await getDocs(allBooksQuery)
    console.log('All books:', allBooksSnapshot.docs.map(doc => doc.data()))
    
    // 查询 ISBN > 1000 的书籍，按 ISBN 降序排列，限制 10 条
    const q = query(
      collection(db, 'books'), 
      where('isbn', '>', 1000),
      orderBy('isbn', 'desc'),
      limit(10)
    )
    const querySnapshot = await getDocs(q)
    const booksArray = []
    querySnapshot.forEach((doc) => {
      booksArray.push({ id: doc.id, ...doc.data() })
    })
    books.value = booksArray
    console.log('Filtered books:', books.value)
  } catch (error) {
    console.error('Error fetching books: ', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchBooks()
})
</script>
