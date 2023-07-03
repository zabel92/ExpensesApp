import React, { useLayoutEffect, useState } from "react";
import { View } from "react-native";
import ExpenseForm from "../../components/ExpenseForm/ExpenseForm";
import ErrorOverlay from "../../components/UI/ErrorOverlay/ErrorOverlay";
import IconButton from "../../components/UI/IconButton/IconButton";
import LoadingOverlay from "../../components/UI/LoadingOverlay/LoadingOverlay";
import { GlobalStyles } from "../../constants/styles";
import useAddExpense from "../../hooks/useAddExpense";
import useRemoveExpense from "../../hooks/useRemoveExpense";
import useUpdateExpense from "../../hooks/useUpdateExpense";
import { useAppSelector } from "../../store/redux";
import { deleteExpense, storeExpense, updateExpense } from "../../utils/http";
import { useStyles } from "./ManageExpense.styles";

const ManageExpense = ({ route, navigation }: any) => {
  const { styles } = useStyles();
  const expenses = useAppSelector((state) => state.expenses);
  const { removeExpense } = useRemoveExpense();
  const { setExpense } = useAddExpense();
  const { editExpense } = useUpdateExpense();

  const [submittingData, setSubmittingData] = useState<boolean>(false);
  const [error, setError] = useState<string | null>();

  const editedExpenseId = route.params?.expenseId;

  const isEditing = !!editedExpenseId;

  const selectedExpense = expenses.find(
    (expense) => expense.id === editedExpenseId
  );

  useLayoutEffect(() => {
    navigation.setOptions({
      title: isEditing ? "Edit Expense" : "Add Expense",
    });
  }, [navigation, isEditing]);

  const deleteExpenseHandler = async () => {
    setSubmittingData(true);
    try {
      await deleteExpense(editedExpenseId);
      removeExpense(editedExpenseId);
      navigation.goBack();
    } catch (error) {
      setError("Could not delete expense - please try again later!");
      setSubmittingData(false);
    }
  };

  const cancelHandler = () => {
    navigation.goBack();
  };

  const confirmHandler = async (expenseData: any) => {
    setSubmittingData(true);
    try {
      if (isEditing) {
        await updateExpense(editedExpenseId, expenseData);
        editExpense(editedExpenseId, expenseData);
      } else {
        const id = await storeExpense(expenseData);
        setExpense({ ...expenseData, id: id });
      }
      navigation.goBack();
    } catch (error) {
      setError("Could not save data - please try again later!");
      setSubmittingData(false);
    }
  };

  if (error && !submittingData) {
    return <ErrorOverlay message={error} />;
  }

  if (submittingData) {
    return <LoadingOverlay />;
  }

  return (
    <View style={styles.container}>
      <ExpenseForm
        onCancel={cancelHandler}
        onSubmit={confirmHandler}
        submitButtonLabel={isEditing ? "Update" : "Add"}
        defaultValues={selectedExpense}
      />

      {isEditing && (
        <View style={styles.deleteContainer}>
          <IconButton
            icon="trash"
            size={36}
            color={GlobalStyles.colors.error500}
            onPress={deleteExpenseHandler}
          />
        </View>
      )}
    </View>
  );
};

export default ManageExpense;
