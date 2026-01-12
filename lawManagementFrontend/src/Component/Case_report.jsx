import React from "react";
import {
  Page,
  Text,
  View,
  Document,
  StyleSheet,
  Link,
} from "@react-pdf/renderer";
import data from "../utils/pdf_data.json";

// Create styles
const styles = StyleSheet.create({
  page: {
    padding: 20,
    fontFamily: "Helvetica",
    fontSize: 12,
  },
  section: {
    marginBottom: 20,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
    borderBottom: 1,
  },
  heading: {
    textAlign: "center",
    textDecoration: "underline",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 40,
  },
  key: {
    fontSize: 14,
    fontWeight: "semibold",
    marginBottom: 3,
  },
  value: {
    fontSize: 14,
    fontWeight: "medium",
    marginBottom: 3,
  },
  link: {
    fontSize: 14,
    fontWeight: "medium",
    marginBottom: 3,
  },
  footer: {
    textAlign: "center",
    fontSize: 12,
    marginTop: 50,
    fontWeight: "bold",
    letterSpacing: 2,
  },
});

// PDF Component
const CaseReport = () => (
  <Document>
    <Page size="A4" style={styles.page}>
      <Text style={styles.heading}>Case Report Card</Text>
      {/* Case Report */}
      <View style={styles.section}>
        <Text style={styles.title}>
          Case Report - {data["CASE REPORT"]["Client Name"]}
        </Text>
        <Text style={styles.key}>
          Case Number:{" "}
          <Text style={styles.value}>{data["CASE REPORT"]["Case Number"]}</Text>
        </Text>
        <Text style={styles.key}>
          Legal Practice:{" "}
          <Text style={styles.value}>
            {data["CASE REPORT"]["Legal Practice"]}
          </Text>
        </Text>
        <Text style={styles.key}>
          Case Type:{" "}
          <Text style={styles.value}>{data["CASE REPORT"]["Case Type"]}</Text>
        </Text>
        <Text style={styles.key}>
          Opposing Party:{" "}
          <Text style={styles.value}>
            {data["CASE REPORT"]["Opposing Party"]}
          </Text>
        </Text>
        <Text style={styles.key}>
          Assigned Lawyer:{" "}
          <Text style={styles.value}>
            {data["CASE REPORT"]["Assigned Lawyer"]}
          </Text>
        </Text>
        <Text style={styles.key}>
          Case Status:{" "}
          <Text style={styles.value}>{data["CASE REPORT"]["Case Status"]}</Text>
        </Text>
      </View>

      {/* Case Timeline */}
      <View style={styles.section}>
        <Text style={styles.title}>Case Timeline</Text>
        <Text style={styles.key}>
          Filing Date:{" "}
          <Text style={styles.value}>
            {data["CASE TIMELINE"]["Filing Date"]}
          </Text>
        </Text>
        <Text style={styles.key}>
          Total Hearings:{" "}
          <Text style={styles.value}>
            {data["CASE TIMELINE"]["Total Hearings"]}
          </Text>
        </Text>
        <Text style={styles.key}>
          Last Hearing Date:{" "}
          <Text style={styles.value}>
            {data["CASE TIMELINE"]["Last Hearing Date"]}
          </Text>
        </Text>
        <Text style={styles.key}>
          Next Hearing Date:{" "}
          <Text style={styles.value}>
            {data["CASE TIMELINE"]["Next Hearing Date"]}
          </Text>
        </Text>
      </View>

      {/* Case Progress */}
      <View style={styles.section}>
        <Text style={styles.title}>Case Progress</Text>
        <Text style={styles.key}>
          Case Progress:{" "}
          <Text style={styles.value}>
            {data["CASE PROGRESS"]["Case Progress"]}
          </Text>
        </Text>
        <Text style={styles.key}>
          Legal Comments:{" "}
          <Text style={styles.value}>
            {data["CASE PROGRESS"]["Legal Comments"]}
          </Text>
        </Text>
        <Text style={styles.key}>
          Court Appearance:{" "}
          <Text style={styles.value}>
            {data["CASE PROGRESS"]["Court Appearance"]}
          </Text>
        </Text>
      </View>

      {/* Payment Details */}
      <View style={styles.section}>
        <Text style={styles.title}>Payment Details</Text>
        <Text style={styles.key}>
          Total Fee Agreed:{" "}
          <Text style={styles.value}>
            ${data["PAYMENT DETAILS"]["Total Fee Agreed"]}
          </Text>
        </Text>
        <Text style={styles.key}>
          Amount Paid:
          <Text style={styles.value}>
            {" "}
            ${data["PAYMENT DETAILS"]["Amount Paid"]}
          </Text>
        </Text>
        <Text style={styles.key}>
          Pending Amount:{" "}
          <Text style={styles.value}>
            ${data["PAYMENT DETAILS"]["Pending Amount"]}
          </Text>
        </Text>
        <Text style={styles.key}>
          Payment Agreement:{" "}
          <Text style={styles.value}>
            {data["PAYMENT DETAILS"]["Payment Agreement"]}
          </Text>
        </Text>
      </View>

      {/* Attachments & Evidence */}
      <View style={styles.section}>
        <Text style={styles.title}>Attachments & Evidence</Text>
        {data["ATTACHMENTS & EVIDENCE"].map((ele, index) => (
          <Text key={index} style={styles.key}>
            <Link style={styles.link} src={ele}>
              {ele}
            </Link>
          </Text>
        ))}
      </View>

      <Text style={styles.footer}>**** END OF REPORT **** </Text>
    </Page>
  </Document>
);

export default CaseReport;
