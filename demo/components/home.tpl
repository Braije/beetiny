<template>
    <div>
        <navigation></navigation>
        <div class="px-5">
            <label for="input_test">{label:for_input}</label>
            <input
                class="border p-2"
                id="input_test"
                name="toto"
                value="{local:toto}"
            >
            <input type="range" value="10"/>
        </div>

    </div>
</template>
