<template>
    <div>
        <h2>Test zone area</h2>

        <div data-if="this.store.get('route') === 'home'">
            This message should be visible in home.
        </div>
        <div data-if="this.store.get('route') !== 'home'">
            yep...
        </div>
        
    </div>
</template>
