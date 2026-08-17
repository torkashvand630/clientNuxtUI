<template>
  <Button v-if="us.me.role" severity="secondary" raised size="small"  type="button" :label="t('createNewQuiz')"
          icon="pi pi-plus"   @click="quiz.newBtnClick()" style="margin: 12px;margin-bottom: 20px" />
  <template v-for="[a,b] in qs.qMap" :key="a">
    <div v-if="!(b as QuizQuestionModel).deleted" class="quizItem">
      <Fieldset :legend=" t('questionNumber') + ' : '+   (b as QuizQuestionModel).qid " :toggleable="true">
        <p>{{ (b as QuizQuestionModel).body }}</p>
        <div class="" style="padding-top: 14px">
          <ButtonGroup>
            <Button v-if="us.me.role" severity="secondary" size="small" :label="t('edit')" @click="quiz.editBtnClick(a)" icon="pi pi-file-edit" />
            <Button  severity="secondary" size="small" :label="t('answer')" @click="quiz.answerBtnClick(a)" icon="pi pi-question" />
            <Button v-if="us.me.role" severity="secondary" size="small" :label="t('result')" @click="quiz.resultBtnClick(a)" icon="pi pi-chart-bar" />
            <Button v-if="us.me.role" severity="secondary" size="small" :label="t('delete')" @click="quiz.deleteBtnClick(a)" icon="pi pi-trash" />
          </ButtonGroup>
        </div>
      </Fieldset>



    </div>
  </template>
</template>
<script setup lang="ts">

import {useUsersStore} from "src/room/users/usersStore.ts";
import {useQuizStore} from "src/room/quiz/quizStore.ts";
import {useLocalStore} from "src/stores/localStore.ts";
import quiz from "src/room/quiz/quiz.ts";
import type {QuizQuestionModel} from "src/model/quiz_pb.ts";

const us=useUsersStore()
const qs = useQuizStore();
const t = useLocalStore().get;
const localStore = useLocalStore();
</script>

<style scoped>

.quizItem {
  max-width: 100%;
  width: 400px;
}

</style>
