<template>
  <div class="container mt-5">
    <div class="row">
      <div class="col-md-8 offset-md-2">
        <h1 class="text-center">Add Book</h1>
        <form @submit.prevent="addBook">
          <div class="mb-3">
            <label for="isbn" class="form-label">ISBN</label>
            <input
              type="text"
              class="form-control"
              id="isbn"
              v-model="isbn"
              placeholder="Enter ISBN"
              required
            />
          </div>
          <div class="mb-3">
            <label for="name" class="form-label">Book Name</label>
            <input
              type="text"
              class="form-control"
              id="name"
              v-model="name"
              placeholder="Enter book name"
              required
            />
          </div>
          <button type="submit" class="btn btn-primary">Add Book</button>
        </form>
      </div>
    </div>
    
    <!-- BookList Component -->
    <div class="row mt-5">
      <div class="col-md-8 offset-md-2">
        <BookList />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { db } from '@/firebase/init.js'
import { collection, addDoc } from 'firebase/firestore'
import BookList from '@/components/BookList.vue'

const isbn = ref('')
const name = ref('')

const addBook = async () => {
  if (!isbn.value || !name.value) {
    alert('Both ISBN and Book Name are required.')
    return
  }
  
  const isbnNumber = parseInt(isbn.value)
  if (isNaN(isbnNumber)) {
    alert('ISBN must be a number.')
    return
  }
  
  try {
    await addDoc(collection(db, 'books'), {
      isbn: isbnNumber, // Save as number
      name: name.value,
      createdAt: new Date() // Add timestamp
    })
    alert('Book added successfully!')
    isbn.value = ''
    name.value = ''
  } catch (error) {
    console.error('Error adding book: ', error)
    alert('Error adding book: ' + error.message)
  }
}
</script>

<style scoped>
.container {
  max-width: 800px;
  margin: 0 auto;
}
</style>