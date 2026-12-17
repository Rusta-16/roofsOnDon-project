<script setup>
import CallbackForm from './components/CallbackForm.vue';
import CatalogSection from './components/CatalogSection.vue';
import ServicesSection from './components/ServicesSection.vue';
import StartPage from './components/StartPage.vue';
import Header from './components/ui/Header.vue';


</script>

<template>
    <header>
        <Header />
    </header>
    <main>
        <StartPage />
        <CatalogSection @select="selectedMaterial = $event" />
        <ServicesSection />
        <CallbackForm :selected-material="selectedMaterial" />
    </main>
    <footer>

    </footer>
</template>

<style scoped></style>
