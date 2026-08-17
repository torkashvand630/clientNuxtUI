<template>
  <div v-if="true">
    <!--    <div v-html="q.body.replaceAll('\n', '<br>')"></div>-->
    <div>{{ qStore.question.body }}</div>

    <!--    <textarea disabled style="width: 100%;min-height: 150px">{{q.body}}</textarea>-->

    <p style="margin-top: 15px">{{ t('select_correct_option') }}</p>
    <div style="display: flex; flex-direction: column; margin-top: 15px">
      <div class="quizOptionItem">
        <RadioButton v-model="qStore.userSelectedAnswer" inputId="option1" name="option1" value="1" />
        <label for="option1">{{ qStore.question.option1 }}</label>
      </div>
      <div class="quizOptionItem">
        <RadioButton v-model="qStore.userSelectedAnswer" inputId="option2" name="option2" value="2" />
        <label for="option2">{{ qStore.question.option2 }}</label>
      </div>
      <div v-if="qStore.question.option3 != ''" class="quizOptionItem">
        <RadioButton v-model="qStore.userSelectedAnswer" inputId="option3" name="option3" value="3" />
        <label for="option3">{{ qStore.question.option3}}</label>
      </div>
      <div v-if="qStore.question.option4 != ''" class="quizOptionItem">
        <RadioButton v-model="qStore.userSelectedAnswer" inputId="option4" name="option4" value="4" />
        <label for="option4">{{ qStore.question.option4 }}</label>
      </div>
    </div>
    <div style="padding: 10px 0">{{ qStore.answerSendMessage }}</div>
    <Button   severity="secondary" size="small" :label="t('send')" @click="quiz.sendAnswer()"
              :loading="qStore.submitting" icon="pi pi-send" />

  </div>
</template>

<script setup lang="ts">
import { useQuizStore } from 'src/room/quiz/quizStore';
import quiz from 'src/room/quiz/quiz';
const qStore = useQuizStore();
//let q=qStore.question
import { useLocalStore } from 'src/stores/localStore';
const t = useLocalStore().get;
</script>

<style scoped>
.quizOptionItem {
  margin-bottom: 15px;
  gap: 10px;
  display: flex;
}
</style>
